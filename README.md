# Tavo Kelionės · Travel search and booking

I built a travel storefront for a Lithuanian agency. Travellers can compare tour operators’ packages and book the agency’s own cruises and group trips in the same interface.

![Destination cards with starting prices and last-minute offers](destinations.jpg)

**My role** · Independent freelance developer, website redesign and booking automation  
**Full application** · Next.js, TypeScript, Payload CMS, PostgreSQL and Tailwind CSS

## From search to checkout

Travellers choose their destination, departure city, dates, trip length and party size. I mapped the agency’s offers and Waavo’s operator results to a common card layout so travellers can compare them side by side.

![Search form for destination, departure city, date, duration and travellers](search.jpg)

Operator packages open the selected offer in Waavo’s booking flow. For the agency’s own trips, the site holds seats for 30 minutes during checkout and updates the order when Paysera confirms payment.

## When is a deposit enough?

For a trip departing on 22 July, two places at €425 cost €850. With a 20% deposit and a 21-day payment deadline, the travellers can reserve for €170 through 30 June. Starting at midnight on 1 July in Lithuania, the full €850 is due.

This public edition isolates that calculation from the client application. [The payment function](payment-plan.ts) uses small input types in place of generated CMS models. [Date helpers](format.ts) handle Lithuanian calendar dates and local formatting.

Run [the three examples](booking.test.mjs) with Node.js 24. They cover deposits, the midnight boundary and trips that require full payment.

```sh
node booking.test.mjs
```
