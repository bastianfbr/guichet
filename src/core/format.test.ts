import { expect, it } from 'vitest'
import { formatAdmissions } from './format'

it('groups thousands with a narrow no-break space', () => {
  expect(formatAdmissions(1204910)).toBe('1\u202f204\u202f910')
  expect(formatAdmissions(412380)).toBe('412\u202f380')
})

it('leaves small numbers alone', () => {
  expect(formatAdmissions(0)).toBe('0')
  expect(formatAdmissions(999)).toBe('999')
})
