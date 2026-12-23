import test from 'node:test'
import assert from 'node:assert/strict'
import { paymentPlan } from './payment-plan.ts'

const trip = { date: '2027-07-22', pricePerPerson: 425 }
const rules = { depositPercent: 20, fullPaymentDays: 21 }

test('two travellers can reserve with a 20% deposit', () => {
  assert.deepEqual(paymentPlan(rules, trip, 2, new Date('2027-06-01T10:00Z')),
    { total: 850, deposit: 170, balanceDue: '2027-07-01' })
})

test('the cutoff follows midnight in Lithuania', () => {
  const before = paymentPlan(rules, trip, 2, new Date('2027-06-30T20:59Z'))
  const after = paymentPlan(rules, trip, 2, new Date('2027-06-30T21:00Z'))
  assert.equal(before.deposit, 170)
  assert.deepEqual(after, { total: 850, deposit: null, balanceDue: null })
})

test('a trip without a deposit option requires full payment', () => {
  assert.equal(paymentPlan({}, trip, 2, new Date('2027-06-01T10:00Z')).deposit, null)
})
