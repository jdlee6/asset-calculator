```markdown
# Decisions

## Data

- **vue-query over a hand-rolled fetch layer.** Production apps use a proven caching layer; it gives per-currency caching, dedup and race handling for free. Trade-off: a dependency for one endpoint.
- **Fetch only on currency change.** Amount and split are computed live: no submit button, results update as you type or drag.
- **Don't show the old currency's rates while new ones load.** Avoids briefly showing EUR amounts calculated with USD rates.
- **Rates are never persisted.** They should always be fresh.

## State

- **Defaults: 1,000 · USD · 70/30.** First load shows the tool working.
- **Split stored as one number (BTC %); ETH = 100 − split.** The two can never disagree.
- **Persist only user input** in one versioned localStorage key `{ v, amount, currency, split }`, validated on load, falling back to defaults.

## UX

- **BTC/ETH are read-only `<output>` results**, with fiat value alongside.
- **Spinner only when there are no rates yet.** On refresh, existing rates stay visible with "last updated."
- **Validation:** empty, non-numeric, negative, zero, above max, or more than 2 decimals is invalid. Inline error message; results show "—".
- **Slider disabled while the amount is invalid.**
- **Formatting:** `Intl.NumberFormat` for fiat, 8 decimals for crypto.

## Accessibility

- Native `<select>` and range input, real `<label>`s, `aria-live` on results, `aria-invalid` + linked error text, WCAG AA contrast.

## AI use

- Expected by the hiring manager. Used Claude Code as a pair programmer for Vue 3 idioms; architecture and trade-offs are mine.

## Decided while building

- **vue-query retry: 1** — default 3 delays error state ~6s
- **refetchOnWindowFocus: on** (default) — rates refresh when tab regains focus
- **Persistence via plain storage helper** (`helpers/storage.ts`) called from a `watch` in `AssetOverview`. Simpler than a composable; no Vue in the helper.
```

Amount is saved as typed, even when empty or invalid, so a refresh restores exactly what the user left.

Rates refresh on currency change and when the tab regains focus; no polling. A planning tool doesn't need second-by-second prices, and the "Updated Xm ago" label makes the age visible. With more time: refetchInterval for an always-live view.
