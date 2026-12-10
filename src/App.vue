<script setup lang="ts">
import AssetOverview from './components/AssetOverview.vue'
</script>

<template>
  <main class="page">
    <div class="container">
      <header class="header">
        <h1>Asset allocation calculator</h1>
        <p>Enter an amount and choose your BTC/ETH split</p>
      </header>
      <AssetOverview />
    </div>
  </main>
</template>

<style scoped>
.page {
  font-family: Inter, system-ui, sans-serif;
  color: #16181d;
  padding: 56px 24px;
  background: #f6f6f3;
  min-height: 100vh;
  box-sizing: border-box;
}

.container {
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.header {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

h1 {
  margin: 0;
  font-size: 40px;
  line-height: 1.1;
  letter-spacing: -0.02em;
  font-weight: 700;
}

p {
  margin: 0;
  font-size: 16px;
  line-height: 1.5;
  color: #52565e;
}

@media (max-width: 600px) {
  h1 {
    font-size: 28px;
  }
  p {
    font-size: 14px;
  }
}
</style>
