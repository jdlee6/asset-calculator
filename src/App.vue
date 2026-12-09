<script setup lang="ts">
// import HelloWorld from './components/HelloWorld.vue'
// import TheWelcome from './components/TheWelcome.vue'
import { ref } from 'vue'
// ref = useState
// can change without setter like amount.value = '2000'
const amount = ref('1000')
</script>

<template>
  <h1>Asset allocation calculator</h1>
  <!-- v-model == 2way bind ie: setAmount(...) -->
  <input v-model="amount" />
  <!-- dont reference amount.value in template -->
  <p>{{ amount }}</p>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}
</style>
