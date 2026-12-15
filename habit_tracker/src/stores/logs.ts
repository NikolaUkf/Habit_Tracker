import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export type LogsMap = Record<string, string[]>

const STORAGE_KEY = 'habit_tracker_logs'

function loadLogs(): LogsMap {
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch (e) {
    console.error('Nepodarilo sa načítať logy z localStorage:', e)
    return {}
  }
}

export const useLogsStore = defineStore('logs', () => {
  const logsByHabit = ref<LogsMap>(loadLogs())

  watch(
    logsByHabit,
    (newLogs) => {
      if (typeof window === 'undefined') return
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newLogs))
      } catch (e) {
        console.error('Nepodarilo sa uložiť logy do localStorage:', e)
      }
    },
    { deep: true }
  )

  const isCompleted = (habitId: string, date: string): boolean => {
    return logsByHabit.value[habitId]?.includes(date) ?? false
  }

  const getCompletedDates = (habitId: string): string[] => {
    return logsByHabit.value[habitId] ?? []
  }

  const totalCompletedCount = computed(() => {
    return Object.values(logsByHabit.value).reduce(
      (total, dates) => total + dates.length,
      0
    )
  })


  const toggleLog = (habitId: string, date: string): void => {
    const currentDates = logsByHabit.value[habitId] ?? []
    const index = currentDates.indexOf(date)

    if (index !== -1) {
      currentDates.splice(index, 1)
      if (currentDates.length === 0) {
        delete logsByHabit.value[habitId]
      }
    } else {

      if (!logsByHabit.value[habitId]) {
        logsByHabit.value[habitId] = []
      }
      logsByHabit.value[habitId].push(date)
    }
  }


  const removeLogsForHabit = (habitId: string): void => {
    if (habitId in logsByHabit.value) {
      delete logsByHabit.value[habitId]
    }
  }

  return {
    logsByHabit,
    isCompleted,
    getCompletedDates,
    totalCompletedCount,
    toggleLog,
    removeLogsForHabit,
  }
})