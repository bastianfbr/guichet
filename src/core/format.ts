// fr-FR groups thousands with U+202F (narrow no-break space), so figures never wrap.
const admissions = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })

export const formatAdmissions = (count: number): string => admissions.format(count)
