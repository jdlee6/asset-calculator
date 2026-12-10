<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { formatRelativeTime } from '../helpers/format'
import { formatFiat } from '../helpers/format'
import type { Currency } from '../constants'

defineProps<{
  isPending: boolean
  isError: boolean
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
      <span v-if="rates" class="error-text">
        Couldn't refresh rates · Last updated {{ formatRelativeTime(updatedAt!, now) }} · <button type="button" @click="$emit('retry')">Retry</button>
      </span>
      <span v-else role="alert" class="error-text error-critical">
        Couldn't load {{ currency }} rates · <button type="button" @click="$emit('retry')">Retry</button>
      </span>
    </template>
    <template v-else>
      <span v-if="rates" class="rates">
        1 BTC = {{ formatFiat(1 / rates.BTC, currency) }} · 1 ETH =
        {{ formatFiat(1 / rates.ETH, currency) }}
      </span>
      <span class="updated">Updated {{ updatedAt ? formatRelativeTime(updatedAt, now) : 'just now' }}</span>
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

.rates::after {
  content: ' · ';
}

@media (max-width: 600px) {
  .rates::after {
    content: '';
  }
  .updated {
    display: block;
  }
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

.error-critical {
  color: #b42318;
}

.error-critical button {
  color: #b42318;
}
</style>
