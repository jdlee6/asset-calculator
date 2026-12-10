# PLAN

## Design mocks

Reference only. They're in a design-tool template syntax.
Use them for layout, copy, colors, states not as code to port.

Responsive design mocks can be found:

designs/main.dc.html
designs/states.dc.html

## Components

src/components/

1. AssetOverview.vue container: owns amount/currency/split, calls useExchangeRates + persistence, computes results
2. AmountInput.vue amount field + currency <select>, inline validation error
3. SplitSlider.vue native range + "70% BTC · 30% ETH" label, disabled when amount invalid
4. AllocationResult.vue one <output> card (label, crypto amount, fiat value), used twice: BTC and ETH
5. RatesStatus.vue loading / error + retry / "last updated" line

Data flow: AssetOverview → props down, v-model up (defineModel). Children hold no state of their own.

## State

- User input (persisted): amount, currency, split (BTC %; ETH = 100 − split)
- Server (vue-query, key ['rates', currency]): data, isPending, isFetching, error, dataUpdatedAt
  - refetch for when currency is changed
- Derived (computed): btcAmount, ethAmount, isEmpty/invalid

## Behavior

- Fetch only on currency change; amount/split recompute instantly, no submit button
- Spinner only on isPending (no rates); on isFetching show existing rates + "last updated"
- Error: message + inputs stay usable
- Persist: one localStorage key { v: 1, amount, currency, split }, validated on load → defaults if bad. Rates never persisted.
- Layout: two columns on desktop, stacked on mobile.
- Result cards and the status row have fixed heights; states swap content only (no layout shift).

## API

GET https://api.coinbase.com/v2/exchange-rates?currency=USD|EUR|GBP
rate = crypto per 1 unit of fiat → btc = amount × split% × rate

## Helpers

- parseAmount(): invalid if empty, non-numeric, negative, zero, > MAX_AMOUNT, > 2 decimals
- allocate(amount, splitPct, rates) → { btc, eth }
- Formatting: Intl.NumberFormat for fiat, 8 decimals for crypto

## Tests

parseAmount(), allocate(), saved-state validation, fetchRates parsing (mocked fetch)

## Accessibility

<label> on every control, aria-live="polite" on results, aria-invalid + aria-describedby on amount error, WCAG AA contrast

## Build order (= commit history)

1. scaffold [x]
2. constants + helpers + tests [x]
3. api + useExchangeRates [x]
4. UI with all states [x]
5. persistence [x]
6. a11y pass
7. README + DECISIONS
