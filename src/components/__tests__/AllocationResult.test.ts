import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AllocationResult from '../AllocationResult.vue'

describe('AllocationResult', () => {
  it('renders crypto amount and fiat value', () => {
    const wrapper = mount(AllocationResult, {
      props: {
        label: 'BTC to buy',
        cryptoAmount: '0.01234567',
        fiatValue: '$700.00 of BTC',
        variant: 'btc',
      },
    })
    expect(wrapper.find('.label').text()).toBe('BTC to buy')
    expect(wrapper.find('.crypto').text()).toBe('0.01234567')
    expect(wrapper.find('.fiat').text()).toBe('$700.00 of BTC')
  })

  it('shows skeleton when loading', () => {
    const wrapper = mount(AllocationResult, {
      props: {
        label: 'BTC to buy',
        cryptoAmount: '0.01234567',
        fiatValue: '$700.00 of BTC',
        variant: 'btc',
        loading: true,
      },
    })
    expect(wrapper.find('.skeleton').exists()).toBe(true)
    expect(wrapper.find('.crypto').exists()).toBe(false)
  })

  it('applies variant class', () => {
    const wrapper = mount(AllocationResult, {
      props: {
        label: 'ETH to buy',
        cryptoAmount: '0.5',
        fiatValue: '$300.00 of ETH',
        variant: 'eth',
      },
    })
    expect(wrapper.find('.allocation-result.eth').exists()).toBe(true)
  })
})
