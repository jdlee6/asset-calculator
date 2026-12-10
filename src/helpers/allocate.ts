export type Rates = { BTC: number; ETH: number }

export const allocate = (
  amount: number,
  splitPct: number,
  rates: Rates,
): { btc: number; eth: number } => {
  const btc = amount * (splitPct / 100) * rates.BTC
  const eth = amount * ((100 - splitPct) / 100) * rates.ETH
  return { btc, eth }
}
