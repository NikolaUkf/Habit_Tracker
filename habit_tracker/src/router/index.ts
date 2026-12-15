import { createRouter, createWebHashHistory } from 'vue-router'
import DashboardView from '../views/DashBoardView.vue'
import CalendarView from '../views/CalendarView.vue'
import XpStatsView from '../views/XpStatsView.vue'
import HabitsCrudView from '../views/HabitsCrudView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/calendar', name: 'calendar', component: CalendarView },
    { path: '/xp', name: 'xp', component: XpStatsView },
    { path: '/habits', name: 'habits', component: HabitsCrudView }
  ]
})

export default router