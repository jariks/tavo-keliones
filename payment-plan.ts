import { addDays, toISODate, todayLT } from './format.ts'

// Minimal inputs for the standalone example, in place of generated CMS types.
interface Offer {
  depositPercent?: number | null
  fullPaymentDays?: number | null
}
interface Departure {
  date: string
  pricePerPerson: number
}

export interface PaymentPlan {
  total: number
  /** null when the full price is due now */
  deposit: number | null
  /** Last day to pay the balance (YYYY-MM-DD), when a deposit is allowed */
  balanceDue: string | null
}

/**
 * Deposit rules for the agency's own offers: `depositPercent` up front unless departure is
 * closer than `fullPaymentDays`, in which case everything is paid at once.
 */
export function paymentPlan(
  offer: Pick<Offer, 'depositPercent' | 'fullPaymentDays'>,
  departure: Pick<Departure, 'date' | 'pricePerPerson'>,
  travellers: number,
  today = new Date(),
): PaymentPlan {
  const total = Math.round(departure.pricePerPerson * travellers * 100) / 100
  const percent = offer.depositPercent ?? 0
  const fullDays = offer.fullPaymentDays ?? 21
  const departureDate = new Date(`${departure.date.slice(0, 10)}T12:00:00Z`)
  const balanceDue = addDays(departureDate, -fullDays)

  // Compared as Lithuanian calendar days: due today means everything is paid now.
  if (percent <= 0 || percent >= 100 || toISODate(balanceDue) <= todayLT(today)) {
    return { total, deposit: null, balanceDue: null }
  }
  return {
    total,
    deposit: Math.ceil((total * percent) / 100),
    balanceDue: toISODate(balanceDue),
  }
}
