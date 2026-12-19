// Keeps the <title> and the box-office headings and tables of an Allociné page.
import { readFileSync } from 'node:fs'

const html = readFileSync(process.argv[2], 'utf8')
const title = /<title>[\s\S]*?<\/title>/.exec(html)?.[0] ?? ''
const sections = html.match(
  /<div class="titlebar section-title"><h2[^\n]*Box Office[^\n]*<\/h2><\/div>\s*<table[\s\S]*?<\/table>/g,
)
// Without tables, keep a slice of the body: the parser must still find nothing.
const body =
  sections?.join('\n\n') ?? html.slice(html.indexOf('<body'), html.indexOf('<body') + 4000)

process.stdout.write(`<!doctype html>\n${title}\n${body}\n`)
