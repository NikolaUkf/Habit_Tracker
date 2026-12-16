<script setup lang="ts">
import { computed } from 'vue'
import type { Habit } from '../types/habit'

const props = withDefaults(
  defineProps<{
    habit: Habit
    completed?: boolean
    currentCount?: number
    showActions?: boolean
  }>(),
  {
    completed: false,
    currentCount: 0,
    showActions: false
  }
)

const emit = defineEmits<{
  toggle: [id: number]
  increment: [delta: number]
  edit: [habit: Habit]
  delete: [id: number]
}>()

const initials = computed<string>(() =>
  props.habit.category.slice(0, 2).toUpperCase()
)
</script>

<template>
  <div class="habit-row">
    <div class="row-left">
      <div class="avatar" :class="habit.color">{{ initials }}</div>

      <div>
        <div class="habit-title" :class="{ done: completed }">{{ habit.title }}</div>
        <div class="habit-meta">
          {{ habit.category }} · {{ habit.partOfDay || 'Dnes' }} ·
          <span v-if="habit.completedDates.length > 0">
            Séria: {{ habit.completedDates.length }} dní ·
          </span>
          <strong>+{{ habit.xp }} b</strong>
        </div>
      </div>
    </div>

    <div class="row-right">
      <div v-if="(habit.targetCount || 1) > 1" class="stepper">
        <button type="button" @click="emit('increment', -1)">−</button>
        <span>{{ currentCount }}/{{ habit.targetCount }}</span>
        <button type="button" @click="emit('increment', 1)">+</button>
      </div>

      <button
        type="button"
        class="done-btn"
        :class="[habit.color, { completed }]"
        @click="emit('toggle', habit.id)"
      >
        {{ completed ? '✓ Splnené' : 'Splniť' }}
      </button>

      <template v-if="showActions">
        <button type="button" class="mini-btn" @click="emit('edit', habit)">Upraviť</button>
        <button type="button" class="mini-btn danger" @click="emit('delete', habit.id)">Zmazať</button>
      </template>
    </div>
  </div>
</template>

<style scoped>
.habit-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 14px 18px;
  background: var(--surface-white);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.row-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 0.82rem;
  font-weight: 700;
  color: #1c1c1c;
  flex-shrink: 0;
}

.avatar.pink, .done-btn.pink     { background: var(--pastel-pink); }
.avatar.blue, .done-btn.blue     { background: var(--pastel-blue); }
.avatar.yellow, .done-btn.yellow { background: var(--pastel-yellow); }
.avatar.green, .done-btn.green   { background: var(--pastel-green); }

.habit-title {
  font-weight: 700;
  font-size: 0.96rem;
}

.habit-title.done {
  text-decoration: line-through;
  opacity: 0.6;
}

.habit-meta {
  font-size: 0.78rem;
  color: var(--muted);
  margin-top: 2px;
}

.row-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.stepper {
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 0.82rem;
  font-weight: 600;
}

.stepper button {
  border: none;
  background: transparent;
  color: var(--text);
  font-size: 1rem;
  cursor: pointer;
}

.done-btn {
  border: none;
  color: #1c1c1c;
  padding: 9px 18px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
}

.done-btn.completed :global(html.dark) .done-btn.completed {
  background: #f3f1eb;
  color: #141414;
}

.mini-btn {
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 0.76rem;
  cursor: pointer;
}

.mini-btn.danger {
  background: #f4d1d1;
  color: #1c1c1c;
}
</style>