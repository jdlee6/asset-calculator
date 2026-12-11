import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SplitSlider from '../SplitSlider.vue'

describe('SplitSlider', () => {
  it('renders with current split value', () => {
    const wrapper = mount(SplitSlider, {
      props: { modelValue: 70, disabled: false },
    })
    expect((wrapper.find('input[type="range"]').element as HTMLInputElement).value).toBe('70')
    expect(wrapper.text()).toContain('70%')
    expect(wrapper.text()).toContain('30%')
  })

  it('emits update on input', async () => {
    const wrapper = mount(SplitSlider, {
      props: { modelValue: 70, disabled: false },
    })
    await wrapper.find('input').setValue('50')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([50])
  })

  it('disables slider when disabled prop is true', () => {
    const wrapper = mount(SplitSlider, {
      props: { modelValue: 70, disabled: true },
    })
    expect((wrapper.find('input').element as HTMLInputElement).disabled).toBe(true)
  })
})
