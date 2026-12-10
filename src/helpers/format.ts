import type { Currency } from '../constants'

const fiatFormatter = new Map<Currency, Intl.NumberFormat>()

export const formatFiat = (value: number, currency: Currency): string => {
  let fmt = fiatFormatter.get(currency)
  if (!fmt) {
    fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency })
    fiatFormatter.set(currency, fmt)
  }

  return fmt.format(value)
}

export const formatCrypto = (value: number): string => {
  return value.toFixed(8)
}

export const formatRelativeTime = (date: Date, now = Date.now()): string => {
  const seconds = Math.floor((now - date.getTime()) / 1000)
  if (seconds < 60) return 'just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
  return `${Math.floor(seconds / 3600)}h ago`
}
