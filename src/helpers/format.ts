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
