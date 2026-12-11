# Decisions

## Data

- **vue-query over a hand-rolled fetch layer** — Production apps use a proven caching layer; it gives per-currency caching, dedup and race handling for free. Trade-off: a dependency for one endpoint.
- **Fetch only on currency change** — Amount and split are computed live: no submit button, results update as you type or drag.
- **Don't show the old currency's rates while new ones load** — Avoids briefly showing EUR amounts calculated with USD rates.
- **Rates are never persisted** — They should always be fresh.

## State

- **Defaults: 1,000 · USD · 70/30** — First load shows the tool working.
- **Split stored as one number (BTC %); ETH = 100 − split** — The two can never disagree.
- **Persist only user input** in one versioned localStorage key `{ v, amount, currency, split }`, validated on load, falling back to defaults.
- **Amount saved as typed** — Even when empty or invalid, so a refresh restores exactly what the user left.
- **Persistence via plain storage helper** (`helpers/storage.ts`) called from a `watch` in `AssetOverview`. Simpler than a composable; no Vue in the helper.

## UX

- **No component library** — Native elements are accessible by default; five controls don't justify the weight.
- **BTC/ETH are read-only `<output>` results** — with fiat value alongside.
- **Skeleton + "Loading rates…" only when there are no rates yet** — Inputs stay usable while loading; disabling removes controls from tab order and gives no explanation. On refresh, existing rates stay visible with "last updated."
- **Input sanitization** — Strip non-digits (allow only digits and `.`), limit to 2 decimal places. Prevents commas/letters from appearing in the field.
- **Validation** — empty, non-numeric, negative, zero, above max, or more than 2 decimals is invalid. Inline error message; results show "—".
- **Slider disabled while the amount is invalid** — the split has no effect without a valid amount.
- **Formatting** — `Intl.NumberFormat` for fiat, 8 decimals for crypto.

## UI States

- **Normal** — Shows BTC/ETH amounts with "1 BTC = $X · Updated Y"
- **Loading** — Skeleton shimmer on result cards, "Loading rates…", inputs stay enabled
- **Refresh failed** — Shows cached amounts, "Couldn't refresh rates · Last updated X · Retry"
- **Load failed** — Shows "—", red "Couldn't load USD rates · Retry" with `role="alert"`
- **Invalid input** — Shows "—", validation error, slider disabled

## Accessibility

- Native `<select>` and range input, real `<label>`s, `aria-live` on results, `aria-invalid` + linked error text, WCAG AA contrast.

## Technical

- **Container + presentational pattern** — `AssetOverview` owns state, children use `defineModel`, `AllocationResult` reused for BTC/ETH.
- **vue-query retry: 1** — Default 3 delays error state ~6s.
- **refetchOnWindowFocus: on** (default) — Rates refresh when tab regains focus. No polling; a planning tool doesn't need second-by-second prices. The "Updated Xm ago" label makes the age visible.

## AI use

- Used Claude Code as a pair programmer for Vue 3 idioms; architecture and trade-offs are mine.

## Future improvements

- `refetchInterval` for an always-live view
- Thousands separators on blur (input formatting)
- Debounce `saveState` localStorage writes on keystroke — reduces write frequency, though writes this small (~100 bytes) are cheap
- Edit BTC/ETH amounts to calculate backwards
- Localized input and output (browser locale)
