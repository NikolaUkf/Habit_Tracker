<script setup lang="ts">
import { computed } from 'vue'
import type { Habit } from '../types/habit'

const props = defineProps<{
  date: string
  habits: Habit[]
}>()

const sortedHabits = computed<Habit[]>(() =>
  [...props.habits].sort((a, b) => a.time.localeCompare(b.time))
)
</script>

<template>
  <div class="card-box">
    <div class="tl-head">
      <h3>Denný plán</h3>
      <span class="date-tag">{{ date }}</span>
    </div>

    <div class="tl-list">
      <div
        v-for="habit in sortedHabits"
        :key="habit.id"
        class="tl-item"
        :class="{ done: habit.completedDates.includes(date) }"
      >
        <span class="tl-time">{{ habit.time }}</span>
        <div class="tl-card">
          <strong>{{ habit.title }}</strong>
          <small>{{ habit.category }} • +{{ habit.xp }} XP</small>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tl-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.date-tag {
  font-size: 0.76rem;
  background: var(--surface);
  padding: 4px 10px;
  border-radius: 999px;
}

.tl-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tl-item {
  display: grid;
  grid-template-columns: 48px 1fr;
  align-items: center;
  gap: 8px;
}

.tl-time {
  font-size: 0.76rem;
  color: var(--muted);
}

.tl-card {
  background: var(--surface);
  padding: 10px 12px;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
}

.tl-item.done .tl-card {
  background: var(--pastel-green);
  color: #1c1c1c;
}
</style>