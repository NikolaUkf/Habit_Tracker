<script setup lang="ts">
import type { Component } from 'vue'
import { LayoutDashboard, CalendarDays, ListChecks, BarChart3 } from 'lucide-vue-next'
import { useHabitStore } from '../stores/habitStore'

interface NavLink {
  to: string
  label: string
  icon: Component
  showCount?: boolean
}

const store = useHabitStore()

const links: NavLink[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/calendar', label: 'Kalendár', icon: CalendarDays },
  { to: '/habits', label: 'Návyky', icon: ListChecks, showCount: true },
  { to: '/xp', label: 'Štatistiky', icon: BarChart3 }
]
</script>

<template>
  <aside class="sidebar">
    <div>
      <div class="brand">rytmus</div>

      <div class="status-card">
        <div class="status-row">
          <span>Úroveň {{ store.level }}</span>
          <strong class="gold">{{ store.totalXp }} b</strong>
        </div>
        <div class="bar-bg">
          <div class="bar-fill" :style="{ width: store.xpProgress + '%' }"></div>
        </div>
        <div class="status-row small">
          <span class="muted">Séria dní</span>
          <strong class="pink">{{ store.activeDates.length }} dní</strong>
        </div>
      </div>

      <nav class="nav-list">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="nav-item"
          active-class="active"
        >
          <span class="nav-left">
            <span class="nav-icon">
            <component :is="link.icon" :size="18" :stroke-width="2" aria-hidden="true" />
            </span>
            <span>{{ link.label }}</span>
          </span>
          <span v-if="link.showCount" class="nav-count">{{ store.habits.length }}</span>
        </RouterLink>
      </nav>
    </div>

    <div class="sidebar-bottom">
      <button type="button" class="theme-btn" @click="store.toggleDarkMode">
        <span>{{ store.darkMode ? '☀' : '☾' }}</span>
        <span>{{ store.darkMode ? 'Svetlý režim' : 'Tmavý režim' }}</span>
      </button>

      <RouterLink to="/habits" class="pink-cta">
        + Nový návyk
      </RouterLink>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  background: var(--dark);
  color: #fff;
  border-radius: 28px;
  padding: 22px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
  position: sticky;
  top: 20px;
  align-self: start;
  height: calc(100vh - 40px);
  overflow-y: auto;
}

.brand {
  font-size: 1.55rem;
  font-weight: 700;
  letter-spacing: -0.6px;
  padding-left: 8px;
  margin-bottom: 20px;
}

.status-card {
  background: #202020;
  border: 1px solid #2b2b2b;
  border-radius: 16px;
  padding: 13px 14px;
  margin-bottom: 24px;
}

.status-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.82rem;
}

.status-row.small {
  font-size: 0.78rem;
}

.gold { color: var(--pastel-yellow); }
.pink { color: var(--pastel-pink); }
.muted { color: #8c8982; }

.bar-bg {
  height: 5px;
  background: #333;
  border-radius: 99px;
  overflow: hidden;
  margin: 10px 0;
}

.bar-fill {
  height: 100%;
  background: var(--pastel-yellow);
  border-radius: 99px;
}

.nav-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.nav-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 14px;
  border-radius: 14px;
  color: #a3a098;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: 0.15s;
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-item:hover {
  color: #fff;
  background: #1f1f1f;
}

.nav-item.active {
  background: #272727;
  color: #fff;
}

.nav-item.active .nav-icon {
  color: var(--pastel-pink);
}

.nav-count {
  font-size: 0.78rem;
  color: #8c8982;
}

.sidebar-bottom {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.theme-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  background: transparent;
  border: none;
  color: #b5b2aa;
  padding: 8px 12px;
  font-size: 0.86rem;
  cursor: pointer;
}

.theme-btn:hover {
  color: #fff;
}

.pink-cta {
  display: block;
  text-align: center;
  background: var(--pastel-pink);
  color: #141414;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.9rem;
  padding: 13px;
  border-radius: 999px;
  transition: opacity 0.15s;
}

.pink-cta:hover {
  opacity: 0.9;
}
@media (max-width: 860px) {
  .sidebar {
    position: static;
    height: auto;
  }
}
</style>