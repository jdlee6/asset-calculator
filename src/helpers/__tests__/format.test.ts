import { describe, it, expect } from 'vitest'
import { formatFiat, formatCrypto } from '../format'

describe('formatFiat', () => {
  it('formats USD', () => {
    expect(formatFiat(1234.5, 'USD')).toBe('$1,234.50')
  })

  it('formats EUR', () => {
    expect(formatFiat(1234.5, 'EUR')).toBe('€1,234.50')
  })

  it('formats GBP', () => {
    expect(formatFiat(1234.5, 'GBP')).toBe('£1,234.50')
  })
})

describe('formatCrypto', () => {
  it('pads to 8 decimals', () => {
    expect(formatCrypto(1)).toBe('1.00000000')
  })

  it('preserves small values', () => {
    expect(formatCrypto(0.00012345)).toBe('0.00012345')
  })
})
