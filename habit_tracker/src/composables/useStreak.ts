import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { useLogsStore } from '../stores/logs'
import { calculateCurrentStreak, calculateBestStreak } from '../utils/streak'

export function useStreak(habitId: MaybeRefOrGetter<string>) {
  const logsStore = useLogsStore()

  const completedDates = computed(() => {
    return logsStore.getCompletedDates(toValue(habitId))
  })

  const currentStreak = computed(() => {
    return calculateCurrentStreak(completedDates.value)
  })

  const bestStreak = computed(() => {
    return calculateBestStreak(completedDates.value)
  })

  return {
    currentStreak,
    bestStreak,
  }
}