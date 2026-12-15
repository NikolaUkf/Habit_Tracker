<script setup>
import { ref, computed } from 'vue'
import { useHabitStore, formatDateISO } from '../stores/habitStore'
import SearchFilterBar from '../components/SearchFilterBar.vue'
import HabitForm from '../components/HabitForm.vue'
import HabitItem from '../components/HabitItem.vue'

const store = useHabitStore()
const search = ref('')
const category = ref('Všetky')
const editingHabit = ref(null)
const today = formatDateISO()

const filteredHabits = computed(() =>
  store.habits.filter((h) => {
    const matchText = h.title.toLowerCase().includes(search.value.toLowerCase())
    const matchCat = category.value === 'Všetky' || h.category === category.value
    return matchText && matchCat
  })
)

function handleSave(formData) {
  if (editingHabit.value) {
    store.updateHabit(editingHabit.value.id, formData)
    editingHabit.value = null
  } else {
    store.addHabit(formData)
  }
}
</script>

<template>
  <div>
    <h1 class="page-title">Správa habitov (CRUD)</h1>
    <p class="page-sub">Vytváraj, upravuj alebo odstraňuj svoje návyky.</p>

    <div class="crud-grid">
      <HabitForm
        :editing-habit="editingHabit"
        @save="handleSave"
        @cancel="editingHabit = null"
      />

      <div>
      <SearchFilterBar v-model:category="category" />
      <div class="stack">
        <HabitItem
          v-for="habit in filteredHabits"
          :key="habit.id"
          :habit="habit"
          :completed="store.isCompletedOn(habit, today)"
          :current-count="store.getCountOnDate(habit, today)"
          :show-actions="true"
          @toggle="store.toggleHabitOnDate($event, today)"
          @increment="store.incrementHabit(habit.id, $event, today)"
          @edit="editingHabit = $event"
          @delete="store.deleteHabit($event)"
        />
      </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-title { margin-bottom: 4px; }
.page-sub { color: var(--muted); font-size: 0.9rem; margin-bottom: 18px; }

.crud-grid {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 20px;
  align-items: start;
}

.stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

@media (max-width: 950px) {
  .crud-grid { grid-template-columns: 1fr; }
}
</style>