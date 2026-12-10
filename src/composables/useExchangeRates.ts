import { computed, type Ref } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import type { Currency } from '../constants'
import { fetchRates } from '../api/exchangeRates'

// Vue: pass Ref so query automatically refetches
// when currency changes
export const useExchangeRates = (currency: Ref<Currency>) => {
  return useQuery({
    queryKey: computed(() => ['rates', currency.value]),
    queryFn: () => fetchRates(currency.value),
    // default retries is 3 w/ exponential backoff
    // cut it down for faster uxr
    retry: 1,
  })
}
