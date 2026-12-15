<script setup lang="ts">
import { useHabitStore } from '../stores/habitStore'
import CalendarWidget from '../components/CalendarWidget.vue'
import HabitItem from '../components/HabitItem.vue'
import DayTimeline from '../components/DayTimeline.vue'

const store = useHabitStore()
</script>

<template>
  <div>
    <h1 class="page-title">Kalendár plnenia</h1>
    <p class="page-sub">Vyber si deň a označ splnené návyky pre daný dátum.</p>

    <div class="cal-page-grid">
      <div class="left-col">
        <CalendarWidget
          v-model="store.selectedDate"
          :active-dates="store.activeDates"
        />

        <div class="card-box">
          <h3>Návyky pre {{ store.selectedDate }}</h3>
          <div class="stack">
            <HabitItem
              v-for="habit in store.habits"
              :key="habit.id"
              :habit="habit"
              :completed="store.isCompletedOn(habit, store.selectedDate)"
              :current-count="store.getCountOnDate(habit, store.selectedDate)"
              @toggle="store.toggleHabitOnDate($event, store.selectedDate)"
              @increment="store.incrementHabit(habit.id, $event, store.selectedDate)"
            />
          </div>
        </div>
      </div>

      <DayTimeline
        :date="store.selectedDate"
        :habits="store.habits"
      />
    </div>
  </div>
</template>

<style scoped>
.page-title {
  margin-bottom: 4px;
}

.page-sub {
  color: var(--muted);
  font-size: 0.9rem;
  margin-bottom: 18px;
}

.cal-page-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 20px;
  align-items: start;
}

.left-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 12px;
}

@media (max-width: 900px) {
  .cal-page-grid {
    grid-template-columns: 1fr;
  }
}
</style>