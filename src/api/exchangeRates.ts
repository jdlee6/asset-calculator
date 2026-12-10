import type { Currency } from '../constants'
import type { Rates } from '../helpers/allocate'

const API_URL = `https://api.coinbase.com/v2/exchange-rates?currency=`

export const fetchRates = async (currency: Currency): Promise<Rates> => {
  const res = await fetch(`${API_URL}${currency}`)

  if (!res.ok) throw new Error(`Failed to fetch rates: ${res.status}`)

  const json = await res.json()
  const rates = json.data.rates

  // API returns "how many USD per 1 BTC"
  // Need to inverse "how many BTC per 1 USD"
  return {
    BTC: 1 / Number(rates.BTC),
    ETH: 1 / Number(rates.ETH),
  }
}
