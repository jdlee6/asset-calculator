<script setup lang="ts">
import { formatRelativeTime } from '../helpers/format'

defineProps<{
  isPending: boolean
  isFetching: boolean
  isError: boolean
  errorMessage?: string
  updatedAt?: Date
}>()

defineEmits<{
  retry: []
}>()
</script>

<template>
  <p class="rates-status">
    <template v-if="isPending">Loading rates…</template>
    <template v-else-if="isError">
      {{ errorMessage }} ·
      <button type="button" @click="$emit('retry')">Retry</button>
    </template>
    <template v-else>
      Updated {{ updatedAt ? formatRelativeTime(updatedAt) : 'just now' }}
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
