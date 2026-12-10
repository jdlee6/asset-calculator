<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { type Currency } from '../constants'
import { loadState, saveState } from '../helpers/storage'
import { parseAmount } from '../helpers/parseAmount'
import { allocate } from '../helpers/allocate'
import { formatFiat, formatCrypto } from '../helpers/format'
import { useExchangeRates } from '../composables/useExchangeRates'
import AmountInput from './AmountInput.vue'
import SplitSlider from './SplitSlider.vue'
import AllocationResult from './AllocationResult.vue'
import RatesStatus from './RatesStatus.vue'

const initial = loadState()
const amount = ref(initial.amount)
const currency = ref<Currency>(initial.currency)
const split = ref(initial.split)

const {
  data: rates,
  isPending,
  isFetching,
  isError,
  error,
  dataUpdatedAt,
  refetch,
} = useExchangeRates(currency)

const parsed = computed(() => parseAmount(amount.value))
const isValid = computed(() => parsed.value.ok)

const allocation = computed(() => {
  if (!parsed.value.ok || !rates.value) return null
  return allocate(parsed.value.value, split.value, rates.value)
})

const btcFiatValue = computed(() => {
  if (!parsed.value.ok) return 0
  return parsed.value.value * (split.value / 100)
})

const ethFiatValue = computed(() => {
  if (!parsed.value.ok) return 0
  return parsed.value.value * ((100 - split.value) / 100)
})

watch([amount, currency, split], () => {
  saveState(amount.value, currency.value, split.value)
})
</script>

<template>
  <div class="asset-overview-wrapper">
    <section class="asset-overview">
      <div class="inputs">
        <AmountInput v-model:amount="amount" v-model:currency="currency" />
        <SplitSlider v-model="split" :disabled="!isValid" />
      </div>

      <div class="results" aria-live="polite">
        <AllocationResult
          label="BTC to buy"
          :crypto-amount="allocation ? formatCrypto(allocation.btc) : '—'"
          :fiat-value="
            isValid ? `${formatFiat(btcFiatValue, currency)} of BTC` : 'Enter a valid amount'
          "
          variant="btc"
        />
        <AllocationResult
          label="ETH to buy"
          :crypto-amount="allocation ? formatCrypto(allocation.eth) : '—'"
          :fiat-value="
            isValid ? `${formatFiat(ethFiatValue, currency)} of ETH` : 'Enter a valid amount'
          "
          variant="eth"
        />
      </div>
    </section>
    <RatesStatus
      :is-pending="isPending"
      :is-fetching="isFetching"
      :is-error="isError"
      :error-message="error?.message"
      :updated-at="dataUpdatedAt ? new Date(dataUpdatedAt) : undefined"
      :rates="rates"
      :currency="currency"
      @retry="refetch"
    />
  </div>
</template>

<style scoped>
.asset-overview-wrapper {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.asset-overview {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  background: #ffffff;
  border: 1px solid #e3e3de;
  border-radius: 16px;
  padding: 32px;
}

.inputs {
  flex: 1 1 360px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.results {
  flex: 1 1 300px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
