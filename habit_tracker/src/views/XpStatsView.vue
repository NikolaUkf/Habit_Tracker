<script setup lang="ts">
import { computed } from 'vue'
import { useHabitStore } from '../stores/habitStore'
import type { HabitCategory } from '../types/habit'
import StatBentoCard from '../components/StatBentoCard.vue'

const store = useHabitStore()

const categoryStats = computed(() => {
  const categories: HabitCategory[] = ['Zdravie', 'Pohyb', 'Sústredenie', 'Myseľ', 'Osobné']
  return categories.map((cat) => {
    const completions = store.habits
      .filter((h) => h.category === cat)
      .reduce((sum, h) => sum + h.completedDates.length, 0)
    return { cat, completions }
  })
})

const badges = computed(() => [
  { name: 'Prvý krok', desc: 'Získaj aspoň 20 b', unlocked: store.totalXp >= 20 },
  { name: 'Rozbehnutý', desc: 'Dosiahni Úroveň 2', unlocked: store.level >= 2 },
  { name: 'Konzistencia', desc: 'Aktívny aspoň 3 dni', unlocked: store.activeDates.length >= 3 },
  { name: 'Majster', desc: 'Nazbieraj 300 b', unlocked: store.totalXp >= 300 }
])
</script>

<template>
  <div>
    <h1 class="page-title">XP & Štatistiky</h1>
    <p class="page-sub">Sleduj svoj postup, level a získané odznaky.</p>

    <div class="bento-grid-4">
      <StatBentoCard title="Aktuálny Level" :value="store.level" subtitle="Postup profilu" variant="pink" />
      <StatBentoCard title="Nazbierané XP" :value="store.totalXp" subtitle="Celkové body" variant="yellow" />
      <StatBentoCard title="Do ďalšieho levelu" :value="`${100 - store.xpProgress} XP`" variant="blue" />
      <StatBentoCard title="Odznaky" :value="badges.filter(b => b.unlocked).length + ' / 4'" variant="green" />
    </div>

    <div class="xp-grid">
      <div class="card-box">
        <h3>Splnenia podľa kategórie</h3>
        <div class="bars">
          <div v-for="item in categoryStats" :key="item.cat" class="bar-row">
            <span>{{ item.cat }}</span>
            <div class="track">
              <div class="fill" :style="{ width: Math.min(item.completions * 20, 100) + '%' }"></div>
            </div>
            <strong>{{ item.completions }}×</strong>
          </div>
        </div>
      </div>

      <div class="card-box">
        <h3>Odznaky</h3>
        <div class="badge-list">
          <div
            v-for="b in badges"
            :key="b.name"
            class="badge-item"
            :class="{ unlocked: b.unlocked }"
          >
            <strong>{{ b.unlocked ? '🏆' : '🔒' }} {{ b.name }}</strong>
            <small>{{ b.desc }}</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-title { margin-bottom: 4px; }
.page-sub { color: var(--muted); font-size: 0.9rem; margin-bottom: 18px; }

.xp-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  margin-top: 20px;
}

.bars {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 14px;
}

.bar-row {
  display: grid;
  grid-template-columns: 110px 1fr 34px;
  align-items: center;
  gap: 10px;
  font-size: 0.88rem;
}

.track {
  height: 12px;
  background: var(--surface);
  border-radius: 999px;
  overflow: hidden;
}

.fill {
  height: 100%;
  background: var(--pastel-pink);
}

.badge-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 14px;
}

.badge-item {
  background: var(--surface);
  padding: 12px;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  opacity: 0.55;
}

.badge-item.unlocked {
  background: var(--pastel-yellow);
  opacity: 1;
  color: #1c1c1c;
}

@media (max-width: 850px) {
  .xp-grid { grid-template-columns: 1fr; }
}
</style>