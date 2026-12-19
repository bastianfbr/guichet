import { expect, it } from 'vitest'
import { formatAdmissions, formatShortAdmissions } from './format'

it('groups thousands with a narrow no-break space', () => {
  expect(formatAdmissions(1204910)).toBe('1\u202f204\u202f910')
  expect(formatAdmissions(412380)).toBe('412\u202f380')
})

it('leaves small numbers alone', () => {
  expect(formatAdmissions(0)).toBe('0')
  expect(formatAdmissions(999)).toBe('999')
})

it('shortens figures for chart labels', () => {
  expect([850, 412380, 999600, 1_240_000].map(formatShortAdmissions)).toEqual([
    '850',
    '412k',
    '1\u00a0M',
    '1,2\u00a0M',
  ])
})
