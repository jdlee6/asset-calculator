<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { formatRelativeTime } from '../helpers/format'
import { formatFiat } from '../helpers/format'
import type { Currency } from '../constants'
import type { Rates } from '../helpers/allocate'

defineProps<{
  isPending: boolean
  isFetching: boolean
  isError: boolean
  errorMessage?: string
  updatedAt?: Date
  rates?: { BTC: number; ETH: number }
  currency: Currency
}>()

defineEmits<{
  retry: []
}>()

// Refresh time display every 30s
const now = ref(Date.now())
let interval: number

onMounted(() => {
  interval = setInterval(() => {
    now.value = Date.now()
  }, 30000)
})
onUnmounted(() => clearInterval(interval))
</script>

<template>
  <p class="rates-status">
    <template v-if="isPending">Loading rates…</template>
    <template v-else-if="isError">
      {{ errorMessage }} ·
      <button type="button" @click="$emit('retry')">Retry</button>
    </template>
    <template v-else>
      <template v-if="rates">
        1 BTC = {{ formatFiat(1 / rates.BTC, currency) }} · 1 ETH =
        {{ formatFiat(1 / rates.ETH, currency) }} ·
      </template>
      Updated {{ updatedAt ? formatRelativeTime(updatedAt, now) : 'just now' }}
    </template>
  </p>
</template>

<style scoped>
.rates-status {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: #52565e;
}

button {
  background: none;
  border: none;
  padding: 0;
  color: #3e3ab8;
  font: inherit;
  cursor: pointer;
  text-decoration: underline;
}
button:hover {
  color: #2b2890;
}
</style>
