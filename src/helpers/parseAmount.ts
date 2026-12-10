import { MAX_AMOUNT } from '@/constants'

export type ParseResult =
  | { ok: true; value: number }
  | { ok: false; error: 'empty' | 'nan' | 'nonPositive' | 'tooLarge' | 'tooManyDecimals' }

export const parseAmount = (input: string): ParseResult => {
  const trimmed = input.trim()
  if (trimmed === '') return { ok: false, error: 'empty' }

  const stripped = trimmed.replaceAll(',', '')
  const value = Number(stripped)

  if (Number.isNaN(value)) return { ok: false, error: 'nan' }
  if (value <= 0) return { ok: false, error: 'nonPositive' }
  if (value > MAX_AMOUNT) return { ok: false, error: 'tooLarge' }

  const decimalPart = stripped.split('.')[1]
  if (decimalPart && decimalPart.length > 2) {
    return { ok: false, error: 'tooManyDecimals' }
  }

  return { ok: true, value }
}
