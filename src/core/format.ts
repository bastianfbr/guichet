// fr-FR groups thousands with U+202F (narrow no-break space), so figures never wrap.
const admissions = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })

export const formatAdmissions = (count: number): string => admissions.format(count)

/** Short form for chart labels: 850, 412k, 1,2 M. */
export function formatShortAdmissions(count: number): string {
  if (count < 1000) return formatAdmissions(count)
  const thousands = Math.round(count / 1000)
  if (thousands < 1000) return `${thousands}k`
  return `${(count / 1_000_000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })}\u00a0M`
}
