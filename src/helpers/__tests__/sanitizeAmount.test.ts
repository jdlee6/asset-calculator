import { describe, it, expect } from 'vitest'
import { sanitizeAmount } from '../sanitizeAmount'

describe('sanitizeAmount', () => {
  it('passes through valid input', () => {
    expect(sanitizeAmount('1000')).toBe('1000')
    expect(sanitizeAmount('100.50')).toBe('100.50')
  })

  it('strips non-digit characters', () => {
    expect(sanitizeAmount('1,000')).toBe('1000')
    expect(sanitizeAmount('abc123')).toBe('123')
    expect(sanitizeAmount('$100')).toBe('100')
  })

  it('limits to 2 decimal places', () => {
    expect(sanitizeAmount('100.123')).toBe('100.12')
    expect(sanitizeAmount('100.1')).toBe('100.1')
    expect(sanitizeAmount('100.12')).toBe('100.12')
  })

  it('keeps only first decimal point', () => {
    expect(sanitizeAmount('1.2.3')).toBe('1.23')
    expect(sanitizeAmount('1..2')).toBe('1.2')
    expect(sanitizeAmount('100.50.25')).toBe('100.50')
  })

  it('handles edge cases', () => {
    expect(sanitizeAmount('')).toBe('')
    expect(sanitizeAmount('.')).toBe('.')
    expect(sanitizeAmount('.99')).toBe('.99')
    expect(sanitizeAmount('.999')).toBe('.99')
  })
})
