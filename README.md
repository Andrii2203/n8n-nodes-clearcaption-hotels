# n8n-nodes-clearcaption-hotels

n8n community node: **Google Hotels prices for your dates**, with the price on every booking site Google compares, a price calendar and reviews. Runs [Google Hotels Scraper](https://apify.com/clearcaption/google-hotels-scraper) on Apify: no browser, no proxies. A hotel without a price for your dates is free.

## Install
Settings → Community Nodes → Install → `n8n-nodes-clearcaption-hotels`

## Credentials
Apify API token (free account: https://console.apify.com/sign-up → Settings → Integrations).

## Operations
- **Search Hotels** — hotels of a city, area or landmark
- **Get Hotels by Name** — hotel names with the city, one per line
- **Get Hotels by Link or ID** — Google Hotels or Google Maps links, hotel IDs

Common fields: Check-in, Nights, Currency, Prices From Every Booking Site. **Additional Fields** holds the other filters and options of the actor: check-in in N days (for schedules), guests, stars, rating, amenities, price calendar, reviews, only what changed since the last run. One output item per hotel: `name`, `totalPrice`, `rating`, `address`, `bookingPrices`.

The node waits up to 5 minutes per execution; for thousands of hotels start an async run with the Apify node. Usable as an AI Agent tool.

## Why this one
<!-- factory:why -->
| What buyers asked for in other Google Hotels actors | Here |
|---|---|
| "Number of days not respected": only 1-night prices | Any stay length. `totalPrice` covers the whole stay |
| A free-cancellation-only option | `onlyFreeCancellation`: keeps only offers you can cancel for free, with the deadline |
| More currencies | Any currency Google supports: USD, EUR, GBP, PLN, IDR… |
| Per-site prices in the same run | `includeBookingPrices`: one switch, a separate event, so plain searches stay cheap |
| "Google shows 20 hotels and stops" | Pages are followed: 400 hotels for Paris and 400 for Kraków in one search (tested 4 Dec 2026, ~3.4 KB per hotel) |
| A price calendar / "cheapest day" | `priceCalendarDays` up to 60 days, the same hotels each day, a cheapest-day summary |
| Address and phone | With `includeBookingPrices`: the hotel's address and phone number from Google |
| Runs that fail or return nothing | Google sometimes answers without prices. The actor repeats the request and never charges for a hotel without a price |
| "Hotel by link / ID" | `hotels`: Google Hotels links, entity IDs, Google Maps links or `?cid=`; `hotelNames`: just the name |
| Hotels with no booking-site prices | Each hotel is pinned on Google's comparison page by its ID: 25 of 25 hotels got booking-site prices in our test (before: 1 in 6 had none) |
| "The links under prices give 404" | Every offer and room has a working `bookingUrl`; 13 of 14 opened the booking site (the 14th site blocks bots itself) |
| "Cleared the limit, it still stopped" | `maxHotelsPerLocation: 0` = no limit (up to 1,000 per location) |
| Room types, review texts, photos | `rooms` per site, `reviews` with text, sub-ratings, highlights, photos and the owner's response, hotel `photos` in full size |
<!-- /factory -->

## Price
<!-- factory:price -->
You pay per result, and only for what you get:

- **`hotel`**: a hotel with a price for your dates.
- **`hotel-prices`**: booking-site prices found for a hotel. Charged only when `includeBookingPrices` is on and prices were found.
- **`calendar-day`**: one extra check-in day of the price calendar.
- **`review`**: one review text, only when `includeReviews` is on and only reviews that passed your review filters.

Hotels without a price, hotels removed by your filters and duplicates are free. "Max cost per run" is respected: the actor stops before it would go over.

| Price per 1,000 | Free | Bronze | Silver | Gold and up |
|---|---|---|---|---|
| Hotel with a price for your dates (`hotel`) | $2.53 | $2.20 | $2.03 | $2.03 |
| Prices of all booking sites for one hotel (`hotel-prices`) | $6.50 | $5.95 | $5.40 | $4.85 |
| One extra check-in day of the price calendar (`calendar-day`) | $1.70 | $1.55 | $1.37 | $1.20 |
| One review text (`review`) | $3.00 | $2.72 | $2.44 | $2.13 |

No start fee and no minimum charge. Example on the Free plan: 100 hotels = $0.25; the same 100 hotels with all booking-site prices = up to $0.90.
<!-- /factory -->

MIT. Python client: [clearcaption-google-hotels](https://github.com/Andrii2203/clearcaption-google-hotels) · JS: [clearcaption-hotels-js](https://github.com/Andrii2203/clearcaption-hotels-js)
