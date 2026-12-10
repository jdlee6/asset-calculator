<script setup lang="ts">
defineProps<{
  label: string
  cryptoAmount: string
  fiatValue: string
  variant: 'btc' | 'eth'
  loading?: boolean
}>()
</script>

<template>
  <div class="allocation-result" :class="variant">
    <span class="label">{{ label }}</span>
    <template v-if="loading">
      <div class="skeleton crypto-skeleton"></div>
      <div class="skeleton fiat-skeleton"></div>
    </template>
    <template v-else>
      <output class="crypto">{{ cryptoAmount }}</output>
      <span class="fiat">{{ fiatValue }}</span>
    </template>
  </div>
</template>

<style scoped>
.allocation-result {
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.allocation-result.btc {
  background: #fbf3ea;
}
.allocation-result.btc .label {
  color: #9a4a06;
}

.allocation-result.eth {
  background: #efeefb;
}
.allocation-result.eth .label {
  color: #3e3ab8;
}

.label {
  font-size: 13px;
  font-weight: 600;
}

.crypto {
  font-size: 28px;
  line-height: 1.2;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.fiat {
  font-size: 14px;
  color: #52565e;
}

.skeleton {
  border-radius: 6px;
  background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 50%, #e0e0e0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

.allocation-result.btc .skeleton {
  background: linear-gradient(90deg, #f0e2d2 25%, #fbf3ea 50%, #f0e2d2 75%);
  background-size: 200% 100%;
}

.allocation-result.eth .skeleton {
  background: linear-gradient(90deg, #e0def6 25%, #efeefb 50%, #e0def6 75%);
  background-size: 200% 100%;
}

.crypto-skeleton {
  height: 34px;
  width: 65%;
}

.fiat-skeleton {
  height: 20px;
  width: 40%;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
