<script setup lang="ts">
defineProps<{
  label: string
  cryptoAmount: string
  fiatValue: string
  variant: 'btc' | 'eth'
}>()
</script>

<template>
  <div class="allocation-result" :class="variant">
    <span class="label">{{ label }}</span>
    <output class="crypto">{{ cryptoAmount }}</output>
    <span class="fiat">{{ fiatValue }}</span>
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
</style>
