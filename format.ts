const eur = new Intl.NumberFormat('lt-LT', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

export const formatPrice = (value: number) => eur.format(Math.ceil(value))

// Intl's lt-LT short format is numeric ("10-15"); people expect "spal. 15 d.".
const MONTHS_SHORT = ['saus.', 'vas.', 'kov.', 'bal.', 'geg.', 'birž.', 'liep.', 'rugp.', 'rugs.', 'spal.', 'lapkr.', 'gruod.']
const longDate = new Intl.DateTimeFormat('lt-LT', { month: 'long', day: 'numeric', weekday: 'short', timeZone: 'UTC' })
const longDateWithYear = new Intl.DateTimeFormat('lt-LT', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'short',
  timeZone: 'UTC',
})

/** Dates from Waavo are plain "YYYY-MM-DD"; parse at noon UTC so they never shift a day. */
const parseDay = (iso: string) => new Date(`${iso.slice(0, 10)}T12:00:00Z`)

export const formatShortDate = (iso: string) => {
  const d = parseDay(iso)
  return `${MONTHS_SHORT[d.getUTCMonth()]} ${d.getUTCDate()} d.`
}
/** "lapkričio 26 d., kt"; the year is added only when it isn't the current one. */
export const formatLongDate = (iso: string) => {
  const d = parseDay(iso)
  return (d.getUTCFullYear() === new Date().getUTCFullYear() ? longDate : longDateWithYear).format(d)
}

export const toISODate = (d: Date) => d.toISOString().slice(0, 10)

/** Today's date (YYYY-MM-DD) in Lithuania, where departures and payment deadlines are counted. */
export const todayLT = (now = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Vilnius' }).format(now)

/** "YYYY-MM-DD" plus `days`, or undefined for impossible dates like 2026-13-45. */
export const addDaysISO = (iso: string, days: number) => {
  const d = new Date(`${iso}T12:00:00Z`)
  return Number.isNaN(d.getTime()) ? undefined : toISODate(addDays(d, days))
}

export const addDays = (d: Date, days: number) => {
  const copy = new Date(d)
  copy.setUTCDate(copy.getUTCDate() + days)
  return copy
}

/** Lithuanian plural: forms = [1 naktis, 2 naktys, 10 naktų] */
export function plural(n: number, [one, few, many]: [string, string, string]) {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 9 && (mod100 < 10 || mod100 > 20)) return few
  return many
}

export const nightsLabel = (n: number) => `${n} ${plural(n, ['naktis', 'naktys', 'naktų'])}`
export const personsLabel = (n: number) => `${n} ${plural(n, ['asmuo', 'asmenys', 'asmenų'])}`
