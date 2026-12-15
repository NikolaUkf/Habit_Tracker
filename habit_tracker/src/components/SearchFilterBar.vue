<script setup lang="ts">
import type { HabitCategory } from '../types/habit'

type FilterCategory = 'Všetky' | HabitCategory

withDefaults(
  defineProps<{
    category?: FilterCategory
  }>(),
  {
    category: 'Všetky'
  }
)

const emit = defineEmits<{
  'update:category': [value: FilterCategory]
}>()

const categories: FilterCategory[] = [
  'Všetky',
  'Zdravie',
  'Pohyb',
  'Sústredenie',
  'Myseľ',
  'Osobné'
]
</script>

<template>
  <div class="chips">
    <button
      v-for="cat in categories"
      :key="cat"
      type="button"
      class="chip"
      :class="{ active: category === cat }"
      @click="emit('update:category', cat)"
    >
      {{ cat }}
    </button>
  </div>
</template>

<style scoped>
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.chip {
  border: 1px solid var(--border);
  background: var(--surface-white);
  color: var(--text);
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
}

.chip.active {
  background: var(--dark);
  color: #fff;
  border-color: var(--dark);
}

html.dark .chip.active {
  background: #f3f1eb;
  color: #141414;
}
</style>