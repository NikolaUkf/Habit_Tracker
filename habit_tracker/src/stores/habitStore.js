import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export function formatDateISO(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function daysAgoISO(days) {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return formatDateISO(d)
}

const STORAGE_KEY = 'rytmus_habits_v1'
const THEME_KEY = 'rytmus_dark_v1'
const today = formatDateISO()

const defaultHabits = [
  {
    id: 1,
    title: 'Ranná hydratácia',
    category: 'Zdravie',
    partOfDay: 'Ráno',
    xp: 10,
    targetCount: 4,
    time: '07:30',
    color: 'pink',
    note: 'Vypiť 4 poháre čistej vody počas dopoludnia.',
    completedDates: [daysAgoISO(4), daysAgoISO(3), daysAgoISO(2), daysAgoISO(1)],
    countsByDate: {}
  },
  {
    id: 2,
    title: '30 minút pohybu',
    category: 'Pohyb',
    partOfDay: 'Doobeda',
    xp: 10,
    targetCount: 1,
    time: '10:30',
    color: 'blue',
    note: 'Rýchla chôdza, beh alebo strečing.',
    completedDates: [daysAgoISO(5), daysAgoISO(4), daysAgoISO(3), daysAgoISO(2), daysAgoISO(1)],
    countsByDate: {}
  },
  {
    id: 3,
    title: 'Hlboká práca bez mobilu',
    category: 'Sústredenie',
    partOfDay: 'Doobeda',
    xp: 10,
    targetCount: 2,
    time: '11:30',
    color: 'yellow',
    note: '2 bloky po 45 minút sústredeného štúdia.',
    completedDates: [daysAgoISO(3), daysAgoISO(2)],
    countsByDate: {}
  },
  {
    id: 4,
    title: 'Večerné čítanie knihy',
    category: 'Myseľ',
    partOfDay: 'Večer',
    xp: 10,
    targetCount: 1,
    time: '20:30',
    color: 'pink',
    note: 'Aspoň 15 strán pred spaním bez obrazoviek.',
    completedDates: [daysAgoISO(4), daysAgoISO(1)],
    countsByDate: {}
  }
]

export const useHabitStore = defineStore('habits', () => {
  const saved = localStorage.getItem(STORAGE_KEY)
  const habits = ref(saved ? JSON.parse(saved) : defaultHabits)
  const selectedDate = ref(today)
  const darkMode = ref(localStorage.getItem(THEME_KEY) === 'true')

  document.documentElement.classList.toggle('dark', darkMode.value)

  watch(
    habits,
    (val) => localStorage.setItem(STORAGE_KEY, JSON.stringify(val)),
    { deep: true }
  )

  watch(darkMode, (val) => {
    localStorage.setItem(THEME_KEY, String(val))
    document.documentElement.classList.toggle('dark', val)
  })

  function toggleDarkMode() {
    darkMode.value = !darkMode.value
  }

  function isCompletedOn(habit, dateStr = today) {
    return habit.completedDates.includes(dateStr)
  }

  function getCountOnDate(habit, dateStr = today) {
    const target = habit.targetCount || 1
    if (habit.countsByDate && habit.countsByDate[dateStr] !== undefined) {
      return habit.countsByDate[dateStr]
    }
    return isCompletedOn(habit, dateStr) ? target : 0
  }

  function setHabitCount(id, newCount, dateStr = today) {
    const habit = habits.value.find((h) => h.id === id)
    if (!habit) return
    const target = habit.targetCount || 1
    const clamped = Math.max(0, Math.min(target, newCount))

    if (!habit.countsByDate) habit.countsByDate = {}
    habit.countsByDate[dateStr] = clamped

    const idx = habit.completedDates.indexOf(dateStr)
    if (clamped >= target && idx === -1) {
      habit.completedDates.push(dateStr)
    } else if (clamped < target && idx !== -1) {
      habit.completedDates.splice(idx, 1)
    }
  }

  function incrementHabit(id, delta, dateStr = today) {
    const habit = habits.value.find((h) => h.id === id)
    if (!habit) return
    setHabitCount(id, getCountOnDate(habit, dateStr) + delta, dateStr)
  }

  function toggleHabitOnDate(id, dateStr = selectedDate.value) {
    const habit = habits.value.find((h) => h.id === id)
    if (!habit) return
    const target = habit.targetCount || 1
    const done = isCompletedOn(habit, dateStr)
    setHabitCount(id, done ? 0 : target, dateStr)
  }

  const totalCompletions = computed(() =>
    habits.value.reduce((sum, h) => sum + h.completedDates.length, 0)
  )

  const todayCompletedCount = computed(() =>
    habits.value.filter((h) => h.completedDates.includes(today)).length
  )

  const todayPoints = computed(() => {
    const base = habits.value
      .filter((h) => h.completedDates.includes(today))
      .reduce((sum, h) => sum + h.xp, 0)
    const bonus =
      habits.value.length > 0 && todayCompletedCount.value === habits.value.length ? 20 : 0
    return base + bonus
  })

  const totalXp = computed(() =>
    habits.value.reduce((sum, h) => sum + h.completedDates.length * h.xp, 0)
  )

  const level = computed(() => Math.floor(totalXp.value / 150) + 1)
  const xpProgress = computed(() => Math.round(((totalXp.value % 150) / 150) * 100))
  const xpToNextLevel = computed(() => 150 - (totalXp.value % 150))

  const todayCompletionRate = computed(() => {
    if (!habits.value.length) return 0
    return Math.round((todayCompletedCount.value / habits.value.length) * 100)
  })

  const activeDates = computed(() => {
    const set = new Set()
    habits.value.forEach((h) => h.completedDates.forEach((d) => set.add(d)))
    return Array.from(set)
  })

  const bestHabitStreak = computed(() => {
    return habits.value.reduce((max, h) => Math.max(max, h.completedDates.length), 0)
  })

  const trendLast8Days = computed(() => {
    const total = habits.value.length || 1
    const result = []
    for (let i = 7; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const iso = formatDateISO(d)
      const done = habits.value.filter((h) => h.completedDates.includes(iso)).length
      result.push({
        label: `${d.getDate()}. ${d.getMonth() + 1}.`,
        percent: Math.round((done / total) * 100)
      })
    }
    return result
  })

  const currentWeekBars = computed(() => {
    const labels = ['Po', 'Ut', 'St', 'Št', 'Pi', 'So', 'Ne']
    const total = habits.value.length || 1
    const now = new Date()
    const mondayOffset = (now.getDay() + 6) % 7
    const monday = new Date(now)
    monday.setDate(now.getDate() - mondayOffset)

    return labels.map((label, idx) => {
      const d = new Date(monday)
      d.setDate(monday.getDate() + idx)
      const iso = formatDateISO(d)
      const done = habits.value.filter((h) => h.completedDates.includes(iso)).length
      return {
        label,
        isToday: iso === today,
        percent: Math.round((done / total) * 100)
      }
    })
  })

  const weeklyRate = computed(() => {
    const sum = currentWeekBars.value.reduce((s, d) => s + d.percent, 0)
    return Math.round(sum / 7)
  })

  function addHabit(payload) {
    habits.value.unshift({
      id: Date.now(),
      title: payload.title,
      category: payload.category,
      partOfDay: payload.partOfDay || 'Ráno',
      xp: Number(payload.xp || 10),
      targetCount: Number(payload.targetCount || 1),
      time: payload.time || '09:00',
      color: payload.color || 'pink',
      note: payload.note || '',
      completedDates: [],
      countsByDate: {}
    })
  }

  function updateHabit(id, payload) {
    const idx = habits.value.findIndex((h) => h.id === id)
    if (idx !== -1) {
      habits.value[idx] = {
        ...habits.value[idx],
        ...payload,
        xp: Number(payload.xp || 10),
        targetCount: Number(payload.targetCount || 1)
      }
    }
  }

  function deleteHabit(id) {
    habits.value = habits.value.filter((h) => h.id !== id)
  }

  return {
    habits,
    selectedDate,
    darkMode,
    toggleDarkMode,
    totalXp,
    todayPoints,
    totalCompletions,
    level,
    xpProgress,
    xpToNextLevel,
    todayCompletedCount,
    todayCompletionRate,
    activeDates,
    bestHabitStreak,
    trendLast8Days,
    currentWeekBars,
    weeklyRate,
    isCompletedOn,
    getCountOnDate,
    incrementHabit,
    toggleHabitOnDate,
    addHabit,
    updateHabit,
    deleteHabit
  }
})