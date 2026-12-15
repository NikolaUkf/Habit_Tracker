<script setup lang="ts">
import { ref, computed } from 'vue'
import { useHabitStore, formatDateISO } from '../stores/habitStore'
import type { Habit, HabitCategory } from '../types/habit'
import SearchFilterBar from '../components/SearchFilterBar.vue'
import HabitItem from '../components/HabitItem.vue'

const store = useHabitStore()
const category = ref<'Všetky' | HabitCategory>('Všetky')
const today = formatDateISO()

const todayFormatted = computed<string>(() => {
  const txt = new Date().toLocaleDateString('sk-SK', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
  return txt.charAt(0).toUpperCase() + txt.slice(1)
})

const filteredHabits = computed<Habit[]>(() => {
  if (category.value === 'Všetky') return store.habits
  return store.habits.filter((h) => h.category === category.value)
})

const linePath = computed<string>(() => {
  const pts = store.trendLast8Days.map((item, idx) => ({
    x: idx * 42 + 8,
    y: 58 - (item.percent / 100) * 44
  }))

  return pts.reduce((acc, p, i, arr) => {
    const prev = arr[i - 1]
    if (i === 0 || !prev) return `M ${p.x} ${p.y}`
    const cx = (prev.x + p.x) / 2
    return `${acc} C ${cx} ${prev.y}, ${cx} ${p.y}, ${p.x} ${p.y}`
  }, '')
})
</script>

<template>
  <div class="dashboard">
    <header class="top-header">
      <div>
        <h1>Dobrý deň</h1>
        <p class="date-sub">{{ todayFormatted }}</p>
      </div>
      <div class="top-actions">
        <RouterLink to="/calendar" class="pill-btn outline">Otvoriť kalendár</RouterLink>
        <RouterLink to="/habits" class="pill-btn">+ Nový návyk</RouterLink>
      </div>
    </header>

    <section class="bento-2x2">
      <!-- 1. Žltá karta: Body a úroveň -->
      <div class="bento yellow">
        <span class="icon-circle">🏆</span>
        <p class="card-kicker">BODY A ÚROVEŇ</p>
        <div class="big-row">
          <span class="big-num">{{ store.totalXp }} b</span>
          <span class="sub-inline">+{{ store.todayPoints }} b dnes</span>
        </div>

        <div class="level-labels">
          <span>Úroveň {{ store.level }}</span>
          <span>Ešte {{ store.xpToNextLevel }} b do ďalšej</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" :style="{ width: store.xpProgress + '%' }"></div>
        </div>
        <p class="card-foot">+10 b za splnený návyk • +20 b bonus za 100 % deň</p>
      </div>

      <!-- 2. Ružová karta: Streak + SVG krivka -->
      <div class="bento pink">
        <span class="icon-circle">🔥</span>
        <p class="card-kicker">STREAK ZA ÚSPEŠNOSŤ</p>
        <div class="big-row">
          <span class="big-num">{{ store.activeDates.length }} dní</span>
          <span class="sub-inline">Rekord návyku: {{ store.bestHabitStreak }} dní</span>
        </div>

        <svg class="trend-svg" viewBox="0 0 310 68" preserveAspectRatio="none">
          <path :d="linePath" fill="none" stroke="#1c1c1c" stroke-width="2.3" stroke-linecap="round" />
        </svg>

        <div class="trend-dates">
          <span v-for="d in store.trendLast8Days" :key="d.label">{{ d.label }}</span>
        </div>
      </div>


      <div class="bento green">
        <p class="card-kicker">DNEŠNÝ PROGRES</p>
        <div class="big-row">
          <span class="big-num">{{ store.todayCompletedCount }} / {{ store.habits.length }}</span>
          <span class="sub-inline">{{ store.todayCompletionRate }} %</span>
        </div>

        <div class="week-capsules">
          <div v-for="bar in store.currentWeekBars" :key="bar.label" class="capsule-col">
            <div class="capsule">
              <div class="capsule-fill" :style="{ height: Math.max(bar.percent, 8) + '%' }"></div>
            </div>
            <span class="cap-label" :class="{ today: bar.isToday }">{{ bar.label }}</span>
          </div>
        </div>
      </div>


      <div class="bento blue">
        <div>
          <p class="card-kicker">TÝŽDENNÁ BILANCIA</p>
          <div class="big-row">
            <span class="big-num">{{ store.weeklyRate }} %</span>
            <span class="sub-inline">úspešnosť týždňa</span>
          </div>
        </div>
        <p class="card-foot">Celkom splnených záznamov v histórii: {{ store.totalCompletions }}</p>
      </div>
    </section>

    <section class="habits-section">
      <div class="section-head">
        <h2>Dnešné návyky ({{ store.todayCompletedCount }}/{{ store.habits.length }})</h2>
        <RouterLink to="/habits" class="manage-link">Spravovať návyky →</RouterLink>
      </div>

      <SearchFilterBar v-model:category="category" />

      <div class="habit-stack">
        <HabitItem
          v-for="habit in filteredHabits"
          :key="habit.id"
          :habit="habit"
          :completed="store.isCompletedOn(habit, today)"
          :current-count="store.getCountOnDate(habit, today)"
          @toggle="store.toggleHabitOnDate($event, today)"
          @increment="store.incrementHabit(habit.id, $event, today)"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.top-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.top-header h1 {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.6px;
}

.date-sub {
  color: var(--muted);
  font-size: 0.9rem;
}

.top-actions {
  display: flex;
  gap: 10px;
}

.bento-2x2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 26px;
}

.bento {
  border-radius: 24px;
  padding: 20px 22px;
  position: relative;
  color: #1c1c1c;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 185px;
}

.yellow { background: var(--pastel-yellow); }
.pink   { background: var(--pastel-pink); }
.green  { background: var(--pastel-green); }
.blue   { background: var(--pastel-blue); }

.icon-circle {
  position: absolute;
  top: 18px;
  right: 18px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.08);
  display: grid;
  place-items: center;
  font-size: 0.9rem;
}

.card-kicker {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  opacity: 0.75;
}

.big-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin: 6px 0 12px;
}

.big-num {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.6px;
}

.sub-inline {
  font-size: 0.85rem;
  opacity: 0.85;
}

.level-labels {
  display: flex;
  justify-content: space-between;
  font-size: 0.78rem;
  font-weight: 600;
  margin-bottom: 6px;
}

.progress-track {
  height: 7px;
  background: rgba(0, 0, 0, 0.14);
  border-radius: 99px;
  overflow: hidden;
  margin-bottom: 8px;
}

.progress-fill {
  height: 100%;
  background: #1c1c1c;
  border-radius: 99px;
}

.card-foot {
  font-size: 0.75rem;
  opacity: 0.78;
}

.trend-svg {
  width: 100%;
  height: 62px;
}

.trend-dates {
  display: flex;
  justify-content: space-between;
  font-size: 0.72rem;
  opacity: 0.78;
}

.week-capsules {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 8px;
  margin-top: 6px;
}

.capsule-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex: 1;
}

.capsule {
  width: 16px;
  height: 54px;
  border: 1px dashed rgba(0, 0, 0, 0.35);
  border-radius: 999px;
  padding: 2px;
  display: flex;
  align-items: flex-end;
}

.capsule-fill {
  width: 100%;
  background: #1c1c1c;
  border-radius: 999px;
  transition: height 0.2s;
}

.cap-label {
  font-size: 0.74rem;
  opacity: 0.75;
}

.cap-label.today {
  font-weight: 700;
  text-decoration: underline;
  opacity: 1;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.section-head h2 {
  font-size: 1.15rem;
}

.manage-link {
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
}

.habit-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

@media (max-width: 960px) {
  .bento-2x2 { grid-template-columns: 1fr; }
}
</style>