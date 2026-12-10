# Asset Allocation Calculator

A Vue 3 calculator that shows how to split an investment between BTC and ETH using live Coinbase exchange rates.

<p>
  <img src="docs/desktop.png" width="600" alt="Desktop view">
  <img src="docs/mobile.png" width="200" alt="Mobile view">
</p>

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run test:unit` | Run unit tests |
| `npm run type-check` | TypeScript check |
| `npm run lint` | Lint + fix |

## Architecture

```
src/
├── components/
│   ├── AssetOverview.vue    # Container: state, rates, computed allocations
│   ├── AmountInput.vue      # Amount field + currency select
│   ├── SplitSlider.vue      # BTC/ETH split slider
│   ├── AllocationResult.vue # Result card (reused for BTC/ETH)
│   └── RatesStatus.vue      # Loading/error/updated status
├── composables/
│   └── useExchangeRates.ts  # vue-query wrapper for Coinbase API
├── helpers/
│   ├── parseAmount.ts       # Input validation with error codes
│   ├── allocate.ts          # BTC/ETH allocation math
│   ├── format.ts            # Fiat/crypto formatting
│   └── storage.ts           # localStorage persistence
├── api/
│   └── exchangeRates.ts     # Coinbase API fetch
└── constants.ts             # Currencies, defaults, limits
```

## Key Decisions

- **vue-query** for data fetching — caching, dedup, race handling out of the box
- **Props down, events up** — children hold no state; `AssetOverview` owns everything
- **Result type for validation** — `parseAmount` returns error codes, not just `null`, so UI can show specific messages
- **localStorage persistence** — user input saved on change, validated on load with fallback to defaults
- **No submit button** — results update live as you type or drag

See [DECISIONS.md](DECISIONS.md) for full rationale.

## Testing

Unit tests cover the pure helpers:

```bash
npm run test:unit
```

- `parseAmount` — validation cases (empty, NaN, negative, too large, decimals)
- `allocate` — split math including edge cases (0%, 100%)
- `format` — fiat and crypto formatting

## Accessibility

- Labels on all form controls
- `aria-live="polite"` on results for screen reader announcements
- `aria-invalid` + `aria-describedby` for validation errors
- Visible focus rings (`:focus-visible`)
- `aria-valuetext` on slider for meaningful announcements

## Browser Support

Modern browsers (ES2020+). Tested in Chrome and Safari.
