<script setup lang="ts">
import { computed } from 'vue'

const split = defineModel<number>({ required: true })
const { disabled } = defineProps<{ disabled: boolean }>()

const label = computed(() => `${split.value}% BTC, ${100 - split.value}% ETH`)
</script>

<template>
  <div class="split-slider">
    <div class="header">
      <label for="split" class="label">Split</label>
      <span class="value">{{ label }}</span>
    </div>
    <input
      id="split"
      v-model.number="split"
      type="range"
      min="0"
      max="100"
      step="1"
      :disabled="disabled"
      :aria-valuetext="label"
      class="slider"
    />
    <div class="bar" aria-hidden="true">
      <div class="btc" :style="{ width: `${split}%` }"></div>
      <div class="eth"></div>
    </div>
    <div class="labels">
      <span class="btc-label">BTC {{ split }}%</span>
      <span class="eth-label">ETH {{ 100 - split }}%</span>
    </div>
  </div>
</template>

<style scoped>
.split-slider {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.label {
  font-size: 14px;
  font-weight: 600;
}

.value {
  font-size: 14px;
  color: #52565e;
  font-variant-numeric: tabular-nums;
}

.slider {
  width: 100%;
  height: 44px;
  margin: 0;
  accent-color: #16181d;
}

.slider:focus-visible {
  outline: 3px solid #8b92e8;
  outline-offset: 2px;
}

.bar {
  display: flex;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  background: #eeeeea;
}

.bar .btc {
  background: #c2620f;
}

.bar .eth {
  flex: 1;
  background: #5b57d6;
}

.labels {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 600;
}

.btc-label {
  color: #9a4a06;
}

.eth-label {
  color: #3e3ab8;
}
</style>
