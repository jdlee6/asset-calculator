import { DEFAULTS, CURRENCIES, type Currency } from '../constants'

const STORAGE_KEY = 'asset-calculator'

export const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { v: 1, ...DEFAULTS }

    const data = JSON.parse(raw)

    if (
      data.v === 1 &&
      typeof data.amount === 'string' &&
      CURRENCIES.includes(data.currency) &&
      typeof data.split === 'number' &&
      data.split >= 0 &&
      data.split <= 100
    ) {
      return data
    }
    return { v: 1, ...DEFAULTS }
  } catch {
    return { v: 1, ...DEFAULTS }
  }
}

export const saveState = (amount: string, currency: Currency, split: number) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, amount, currency, split }))
}
