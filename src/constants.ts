export const CURRENCIES = ['USD', 'EUR', 'GBP'] as const
export type Currency = (typeof CURRENCIES)[number]

export const DEFAULTS = { amount: '1000', currency: 'USD', split: 70 } as const
export const MAX_AMOUNT = 1_000_000_000
