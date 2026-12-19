import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { parseBoxOffice } from './parse-box-office'
import { parseWeekEnd } from './parse-week'

const fixture = (id: number) => readFileSync(`test/fixtures/allocine-${id}-2026-12-19.html`, 'utf8')

it('reads a long run that also has a US table', () => {
  expect(parseBoxOffice(fixture(255238))).toEqual({
    firstWeek: 376842,
    weeks: expect.arrayContaining([376842]),
    cumul: 1884582,
    lastWeekEnd: Date.UTC(2020, 2, 18),
  })
})

it('reads a film released this week', () => {
  expect(parseBoxOffice(fixture(1000018371))).toEqual({
    firstWeek: 862887,
    weeks: [862887],
    cumul: 862887,
    lastWeekEnd: Date.UTC(2026, 11, 16),
  })
})

it('reads a film still running', () => {
  expect(parseBoxOffice(fixture(313265))).toMatchObject({ firstWeek: 491357, cumul: 837868 })
})

it('takes the highest total when the last rows read 0', () => {
  const result = parseBoxOffice(fixture(1000008860))
  expect(result).toMatchObject({ firstWeek: 220345, cumul: 687273 })
  // The last row has 0 admissions: it must not count as "still running".
  expect(result?.lastWeekEnd).toBeLessThan(Date.UTC(2026, 5, 10))
})

it('lists the weeks up to the last one with admissions', () => {
  const weeks = parseBoxOffice(fixture(1000008860))?.weeks ?? []
  expect(weeks[0]).toBe(220345)
  expect(weeks.at(-1)).toBeGreaterThan(0)
})

it('finds nothing on a page without a France table', () => {
  expect(parseBoxOffice(fixture(313770))).toBeNull()
})

it('ignores a US table placed before the France one', () => {
  const tables = fixture(255238).match(/<table[\s\S]*?<\/table>/g) ?? []
  const [france = '', us = ''] = tables
  expect(us).toContain('Recettes')
  expect(parseBoxOffice(us + france)).toMatchObject({ firstWeek: 376842, cumul: 1884582 })
  expect(parseBoxOffice(us)).toBeNull()
})

it('accepts any kind of thousands separator', () => {
  const table = (n: string) =>
    `<table><tr><th>Semaine</th><th>Entrées</th><th>Cumul</th></tr>
     <tr><td>1er au 8 mai 2024</td><td>${n}</td><td>${n}</td></tr></table>`
  for (const n of ['1&nbsp;000', '1\u202f000', ' 1 000 ']) {
    expect(parseBoxOffice(table(n))?.cumul).toBe(1000)
  }
})

it('reads week ends across months and ignores other text', () => {
  expect(parseWeekEnd('26 février au 4 mars 2020')).toBe(Date.UTC(2020, 2, 4))
  expect(parseWeekEnd('25 décembre 2024 au 1er janvier 2025')).toBe(Date.UTC(2025, 0, 1))
  expect(parseWeekEnd('semaine inconnue')).toBeNull()
})
