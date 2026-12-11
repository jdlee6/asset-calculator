import { computed, type Ref } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import type { Currency } from '../constants'
import { fetchRates } from '../api/exchangeRates'

export const useExchangeRates = (currency: Ref<Currency>) => {
  return useQuery({
    queryKey: computed(() => ['rates', currency.value]),
    queryFn: () => fetchRates(currency.value),
    retry: 1,
  })
}
