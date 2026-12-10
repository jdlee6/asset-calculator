import { describe, it, expect } from 'vitest'
import { allocate } from '../allocate'

const rates = { BTC: 0.00001, ETH: 0.0005 }

describe('allocate', () => {
  it('splits by percentage', () => {
    const result = allocate(1000, 70, rates)
    expect(result.btc).toBeCloseTo(0.007)
    expect(result.eth).toBeCloseTo(0.15)
  })

  it('handles 100% BTC', () => {
    const result = allocate(1000, 100, rates)
    expect(result.btc).toBeCloseTo(0.01)
    expect(result.eth).toBe(0)
  })

  it('handles 0% BTC', () => {
    const result = allocate(1000, 0, rates)
    expect(result.btc).toBe(0)
    expect(result.eth).toBeCloseTo(0.5)
  })
})
