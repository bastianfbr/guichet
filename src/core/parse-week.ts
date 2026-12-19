const MONTHS = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
]

/** End of a week written like "26 février au 4 mars 2020", as a UTC timestamp. */
export function parseWeekEnd(week: string): number | null {
  const match = /\bau\s+(\d{1,2})(?:er)?\s+(\p{L}+)\s+(\d{4})/u.exec(week)
  if (!match) return null
  const [, day, monthName = '', year] = match
  const month = MONTHS.indexOf(monthName.toLowerCase())
  return month < 0 ? null : Date.UTC(Number(year), month, Number(day))
}
