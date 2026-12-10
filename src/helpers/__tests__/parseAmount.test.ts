import { describe, it, expect } from 'vitest'
import { parseAmount } from '../parseAmount'

describe('parseAmount', () => {
  it('parses valid amount', () => {
    expect(parseAmount('1,000.50')).toEqual({ ok: true, value: 1000.5 })
  })

  it('rejects empty', () => {
    expect(parseAmount('')).toEqual({ ok: false, error: 'empty' })
  })

  it('rejects non-numeric', () => {
    expect(parseAmount('abc')).toEqual({ ok: false, error: 'nan' })
  })

  it('rejects zero', () => {
    expect(parseAmount('0')).toEqual({ ok: false, error: 'nonPositive' })
  })

  it('rejects above max', () => {
    expect(parseAmount('1000000001')).toEqual({ ok: false, error: 'tooLarge' })
  })

  it('rejects too many decimals', () => {
    expect(parseAmount('1.234')).toEqual({ ok: false, error: 'tooManyDecimals' })
  })
})
