# Tavo Kelionės

Tavo Kelionės lists tour operators’ packages alongside the agency’s own cruises and group trips. Both use the same search interface. Operator bookings go through Waavo, while the agency’s own checkout calculates what the traveller owes before sending them to Paysera.

![Destinations and starting prices](destinations.jpg)

## Deposit calculation

[paymentPlan](payment-plan.ts) takes the offer’s payment rules, a departure, the number of travellers and an optional clock value for tests. It returns the total price, the deposit due now and the date the balance is due.

For example, two people book a trip departing on 22 July at €425 each. The agency takes a 20% deposit and requires full payment 21 days before departure.

| Booking date in Lithuania | Due at checkout | Remaining balance |
| --- | ---: | --- |
| 30 June | €170 | €680 due 1 July |
| 1 July | €850 | Paid in full |

The function rounds the total to cents and rounds the deposit up to the nearest euro. When full payment is due, both `deposit` and `balanceDue` are `null`.

## Why the time zone matters

The deadline changes at midnight in Lithuania. In July that’s 21:00 UTC on the previous day. Using the server’s UTC date would keep the deposit option open for three extra hours.

[format.ts](format.ts) uses UTC for arithmetic on date-only values and `Europe/Vilnius` to determine today’s date. [The tests](booking.test.mjs) check both sides of midnight, an ordinary deposit and an offer with no deposit option.

```sh
# Node.js 24
node booking.test.mjs
```

![Travel search by destination, departure city, dates, duration and group size](search.jpg)
