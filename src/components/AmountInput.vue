<script setup lang="ts">
import { computed } from 'vue'
import { CURRENCIES, type Currency } from '../constants'
import { parseAmount, type ParseResult } from '../helpers/parseAmount'
import { sanitizeAmount } from '../helpers/sanitizeAmount'

const amount = defineModel<string>('amount', { required: true })
const currency = defineModel<Currency>('currency', { required: true })

const result = computed<ParseResult>(() => parseAmount(amount.value))

const errorMessage = computed(() => {
  if (result.value.ok) return ''
  const messages = {
    empty: 'Enter an amount',
    nan: 'Use numbers only',
    nonPositive: 'Enter an amount greater than 0',
    tooLarge: 'Enter an amount up to 1,000,000,000',
    tooManyDecimals: 'Use up to 2 decimal places',
  }
  return messages[result.value.error]
})

const currencySymbol: Record<Currency, string> = { USD: '$', EUR: '€', GBP: '£' }

const onInput = (e: Event) => {
  const input = e.target as HTMLInputElement
  const value = sanitizeAmount(input.value)

  if (input.value !== value) input.value = value
  amount.value = value
}
</script>

<template>
  <div class="amount-input">
    <label for="amount" class="label">Investable assets</label>
    <div class="fields">
      <label for="currency" class="sr-only">Currency</label>
      <select id="currency" v-model="currency" class="currency-select">
        <option v-for="c in CURRENCIES" :key="c" :value="c">{{ c }}</option>
      </select>
      <div class="input-wrapper">
        <span class="symbol" aria-hidden="true">{{ currencySymbol[currency] }}</span>
        <input
          id="amount"
          :value="amount"
          @input="onInput"
          inputmode="decimal"
          autocomplete="off"
          :aria-invalid="!result.ok"
          aria-describedby="amount-help"
          class="amount-field"
          :class="{ invalid: !result.ok }"
        />
      </div>
    </div>
    <p id="amount-help" class="help" :class="{ error: !result.ok }">
      {{ errorMessage || `Your holdings in ${currency}` }}
    </p>
  </div>
</template>

<style scoped>
.amount-input {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label {
  font-size: 14px;
  font-weight: 600;
}

.fields {
  display: flex;
  gap: 8px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.currency-select {
  height: 48px;
  padding: 0 12px;
  border: 1px solid #c9cac4;
  border-radius: 10px;
  background: #ffffff;
  color: #16181d;
  font-size: 16px;
  font-weight: 500;
}

.currency-select:focus-visible {
  outline: 3px solid #8b92e8;
  outline-offset: 2px;
}

.input-wrapper {
  position: relative;
  flex: 1;
  min-width: 0;
}

.symbol {
  position: absolute;
  left: 14px;
  top: 13px;
  font-size: 17px;
  color: #52565e;
}

.amount-field {
  width: 100%;
  box-sizing: border-box;
  height: 48px;
  padding: 0 14px 0 32px;
  border: 1px solid #c9cac4;
  border-radius: 10px;
  font-size: 18px;
  font-weight: 500;
  color: #16181d;
  font-variant-numeric: tabular-nums;
}

.amount-field.invalid {
  border-color: #b42318;
}

.amount-field:focus-visible {
  outline: 3px solid #8b92e8;
  outline-offset: 2px;
}

.help {
  margin: 0;
  font-size: 13px;
  line-height: 1.4;
  color: #52565e;
}

.help.error {
  color: #b42318;
}
</style>
