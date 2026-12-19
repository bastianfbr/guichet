import { readTables, type Table } from './html-tables'
import { parseWeekEnd } from './parse-week'

type FranceBoxOffice = {
  firstWeek: number
  /** Admissions of each week, oldest first, up to the last one that had any. */
  weeks: number[]
  cumul: number
  /** End of the last week that had admissions; null if unreadable. */
  lastWeekEnd: number | null
}

type Week = { label: string; entries: number; cumul: number }

const toCount = (cell: string): number | null => {
  const digits = cell.replace(/\D/g, '')
  return digits === '' ? null : Number(digits)
}

/** By headers only: the US table's cells also carry data-heading="Entrées". */
const isFranceTable = ({ headers }: Table): boolean => headers.join('|') === 'Semaine|Entrées|Cumul'

function toWeek([label = '', entries = '', cumul = '']: string[]): Week[] {
  const count = toCount(entries)
  const total = toCount(cumul)
  return count === null || total === null ? [] : [{ label, entries: count, cumul: total }]
}

export function parseBoxOffice(html: string): FranceBoxOffice | null {
  const weeks = readTables(html).find(isFranceTable)?.rows.flatMap(toWeek) ?? []
  const [first] = weeks
  if (!first) return null
  // Rows are chronological and the last ones can read 0.
  const cumul = Math.max(...weeks.map((week) => week.cumul))
  if (cumul === 0) return null
  const lastIndex = weeks.findLastIndex((week) => week.entries > 0)
  const last = weeks[lastIndex]
  return {
    firstWeek: first.entries,
    weeks: weeks.slice(0, lastIndex + 1).map((week) => week.entries),
    cumul,
    lastWeekEnd: last ? parseWeekEnd(last.label) : null,
  }
}
