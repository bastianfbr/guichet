import { Parser } from 'htmlparser2'

// A service worker has no DOMParser (D-008): collect the text of table cells.

export type Table = { headers: string[]; rows: string[][] }

export function readTables(html: string): Table[] {
  const tables: Table[] = []
  let row: string[] | null = null
  let text: string | null = null

  const parser = new Parser({
    onopentag(name) {
      if (name === 'table') tables.push({ headers: [], rows: [] })
      else if (name === 'tr') row = []
      else if (name === 'td' || name === 'th') text = ''
    },
    ontext(chunk) {
      if (text !== null) text += chunk
    },
    onclosetag(name) {
      const table = tables.at(-1)
      if (!table) return
      if (name === 'th' && text !== null) table.headers.push(text.trim())
      if (name === 'td' && text !== null) row?.push(text.trim())
      if (name === 'td' || name === 'th') text = null
      if (name === 'tr' && row?.length) table.rows.push(row)
    },
  })
  parser.end(html)
  return tables
}
