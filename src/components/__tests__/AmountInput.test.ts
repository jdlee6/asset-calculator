import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AmountInput from '../AmountInput.vue'
import type { Currency } from '../../constants'

describe('AmountInput', () => {
  const mountComponent = (amount = '1000', currency: Currency = 'USD') =>
    mount(AmountInput, {
      props: {
        amount,
        currency,
        'onUpdate:amount': (v: string) => wrapper.setProps({ amount: v }),
        'onUpdate:currency': (v: Currency) => wrapper.setProps({ currency: v }),
      },
    })

  let wrapper: ReturnType<typeof mountComponent>

  it('renders with valid amount', () => {
    wrapper = mountComponent('1000')
    expect((wrapper.find('input').element as HTMLInputElement).value).toBe('1000')
    expect(wrapper.find('.help').text()).toBe('Your holdings in USD')
  })

  it('shows error for empty input', () => {
    wrapper = mountComponent('')
    expect(wrapper.find('.help.error').exists()).toBe(true)
    expect(wrapper.find('.help').text()).toBe('Enter an amount')
  })

  it('shows error for non-numeric input', () => {
    wrapper = mountComponent('abc')
    expect(wrapper.find('.help').text()).toBe('Use numbers only')
  })

  it('shows error for amount exceeding max', () => {
    wrapper = mountComponent('9999999999')
    expect(wrapper.find('.help').text()).toBe('Enter an amount up to 1,000,000,000')
  })
})
