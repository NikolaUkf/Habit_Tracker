<script setup lang="ts">
import { reactive, watch } from 'vue'
import type { Habit, HabitPayload } from '../types/habit'

const props = withDefaults(
  defineProps<{
    editingHabit?: Habit | null
  }>(),
  {
    editingHabit: null
  }
)

const emit = defineEmits<{
  save: [payload: HabitPayload]
  cancel: []
}>()

const form = reactive<HabitPayload>({
  title: '',
  category: 'Zdravie',
  partOfDay: 'Ráno',
  xp: 10,
  targetCount: 1,
  time: '08:00',
  color: 'pink',
  note: ''
})

watch(
  () => props.editingHabit,
  (val) => {
    if (val) {
      Object.assign(form, {
        title: val.title,
        category: val.category,
        partOfDay: val.partOfDay,
        xp: val.xp,
        targetCount: val.targetCount,
        time: val.time,
        color: val.color,
        note: val.note
      })
    } else {
      Object.assign(form, {
        title: '',
        category: 'Zdravie',
        partOfDay: 'Ráno',
        xp: 10,
        targetCount: 1,
        time: '08:00',
        color: 'pink',
        note: ''
      })
    }
  },
  { immediate: true }
)

function handleSubmit(): void {
  if (!form.title.trim()) return
  emit('save', { ...form })
  if (!props.editingHabit) {
    form.title = ''
    form.note = ''
  }
}
</script>

<template>
  <form class="card-box habit-form" @submit.prevent="handleSubmit">
    <h3>{{ editingHabit ? 'Upraviť návyk' : 'Pridať nový návyk' }}</h3>

    <div class="grid-2">
      <label>
        Názov návyku *
        <input v-model="form.title" type="text" required placeholder="napr. Ranná hydratácia" />
      </label>

      <label>
        Kategória
        <select v-model="form.category">
          <option>Zdravie</option>
          <option>Pohyb</option>
          <option>Sústredenie</option>
          <option>Myseľ</option>
          <option>Osobné</option>
        </select>
      </label>

      <label>
        Časť dňa
        <select v-model="form.partOfDay">
          <option>Ráno</option>
          <option>Doobeda</option>
          <option>Poobede</option>
          <option>Večer</option>
        </select>
      </label>

      <label>
        Počet krokov za deň
        <input v-model.number="form.targetCount" type="number" min="1" max="10" required />
      </label>

      <label>
        Body (XP)
        <input v-model.number="form.xp" type="number" min="5" max="100" required />
      </label>

      <label>
        Farba odznaku
        <select v-model="form.color">
          <option value="pink">Ružová</option>
          <option value="blue">Modrá</option>
          <option value="yellow">Žltá</option>
          <option value="green">Zelená</option>
        </select>
      </label>
    </div>

    <div class="form-actions">
      <button type="submit" class="pill-btn">
        {{ editingHabit ? 'Uložiť zmeny' : '+ Vytvoriť návyk' }}
      </button>
      <button v-if="editingHabit" type="button" class="pill-btn outline" @click="emit('cancel')">
        Zrušiť
      </button>
    </div>
  </form>
</template>

<style scoped>
.habit-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.8rem;
  font-weight: 600;
}

input, select {
  padding: 9px 12px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg-cream);
  color: var(--text);
  font-size: 0.88rem;
}

.form-actions {
  display: flex;
  gap: 10px;
}

@media (max-width: 600px) {
  .grid-2 { grid-template-columns: 1fr; }
}
</style>