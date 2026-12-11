# Plan

## Design Mocks

Reference only — they're in a design-tool template syntax. Use them for layout, copy, colors, and states, not as code to port.

- `designs/main.dc.html`
- `designs/states.dc.html`

## Components

All in `src/components/`:

| Component | Purpose |
|-----------|---------|
| `AssetOverview.vue` | Container: owns amount/currency/split, calls `useExchangeRates` + persistence, computes results |
| `AmountInput.vue` | Amount field + currency `<select>`, inline validation error |
| `SplitSlider.vue` | Native range + "70% BTC · 30% ETH" label, disabled when amount invalid |
| `AllocationResult.vue` | One `<output>` card (label, crypto amount, fiat value), used twice: BTC and ETH |
| `RatesStatus.vue` | Loading / error + retry / "last updated" line |

**Data flow:** `AssetOverview` → props down, v-model up (`defineModel`). Children hold no state of their own.

## State

- **User input** (persisted): `amount`, `currency`, `split` (BTC %; ETH = 100 − split)
- **Server** (vue-query, key `['rates', currency]`): `data`, `isPending`, `isFetching`, `error`, `dataUpdatedAt`
  - Refetch when currency changes
- **Derived** (computed): `btcAmount`, `ethAmount`, `isEmpty`/`invalid`

## Behavior

- Fetch only on currency change; amount/split recompute instantly, no submit button
- Spinner only on `isPending` (no rates); on `isFetching` show existing rates + "last updated"
- Error: message + inputs stay usable
- Persist: one localStorage key `{ v: 1, amount, currency, split }`, validated on load → defaults if bad. Rates never persisted.
- Layout: two columns on desktop, stacked on mobile
- Result cards and the status row have fixed heights; states swap content only (no layout shift)

## API

```
GET https://api.coinbase.com/v2/exchange-rates?currency=USD|EUR|GBP
```

Rate = crypto per 1 unit of fiat → `btc = amount × split% × rate`

## Helpers

- `parseAmount()` — invalid if empty, non-numeric, negative, zero, > MAX_AMOUNT, > 2 decimals
- `allocate(amount, splitPct, rates)` → `{ btc, eth }`
- `sanitizeAmount()` — strip non-digits, limit to 2 decimal places
- Formatting: `Intl.NumberFormat` for fiat, 8 decimals for crypto

## Tests

- `parseAmount()`, `allocate()`, `sanitizeAmount()`, formatting
- Component tests: `AmountInput`, `AllocationResult`, `SplitSlider`

## Accessibility

- `<label>` on every control
- `aria-live="polite"` on results
- `aria-invalid` + `aria-describedby` on amount error
- WCAG AA contrast

## Build Order

1. Scaffold ✓
2. Constants + helpers + tests ✓
3. API + `useExchangeRates` ✓
4. UI with all states ✓
5. Persistence ✓
6. A11y pass ✓
7. README + DECISIONS ✓
