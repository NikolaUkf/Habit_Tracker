<script setup>
import { ref, computed } from 'vue'
import { formatDateISO } from '../stores/habitStore'

const props = defineProps({
  modelValue: { type: String, required: true },
  activeDates: { type: Array, default: () => [] }
})

const emit = defineEmits(['update:modelValue'])

const current = ref(new Date(props.modelValue))
const weekDays = ['PO', 'UT', 'ST', 'ŠT', 'PI', 'SO', 'NE']

const monthLabel = computed(() =>
  current.value.toLocaleDateString('sk-SK', { month: 'long', year: 'numeric' })
)

const calendarDays = computed(() => {
  const year = current.value.getFullYear()
  const month = current.value.getMonth()
  const firstDay = new Date(year, month, 1)
  const startOffset = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells = []
  for (let i = 0; i < startOffset; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(formatDateISO(new Date(year, month, d)))
  }
  return cells
})

function changeMonth(step) {
  current.value = new Date(current.value.getFullYear(), current.value.getMonth() + step, 1)
}
</script>

<template>
  <div class="card-box">
    <div class="cal-head">
      <button type="button" class="nav-arrow" @click="changeMonth(-1)">←</button>
      <span class="month-pill">{{ monthLabel }}</span>
      <button type="button" class="nav-arrow" @click="changeMonth(1)">→</button>
    </div>

    <div class="cal-grid labels">
      <span v-for="w in weekDays" :key="w">{{ w }}</span>
    </div>

    <div class="cal-grid">
      <template v-for="(dateStr, idx) in calendarDays" :key="idx">
        <span v-if="!dateStr"></span>
        <button
          v-else
          type="button"
          class="day-btn"
          :class="{
            selected: dateStr === modelValue,
            hasData: activeDates.includes(dateStr)
          }"
          @click="emit('update:modelValue', dateStr)"
        >
          {{ Number(dateStr.slice(-2)) }}
        </button>
      </template>
    </div>
  </div>
</template>

<style scoped>
.cal-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.month-pill {
  background: var(--pastel-pink);
  color: #1c1c1c; 
  padding: 5px 14px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: capitalize;
}

.nav-arrow {
  border: none;
  background: var(--surface);
  color: var(--text);
  width: 30px;
  height: 30px;
  border-radius: 50%;
  font-size: 1rem;
  cursor: pointer;
}

.day-btn {
  width: 34px;
  height: 34px;
  margin: auto;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--text);
  font-size: 0.84rem;
  cursor: pointer;
  position: relative;
}

.day-btn:hover {
  background: var(--surface);
}

.day-btn.selected {
  background: var(--pastel-pink);
  color: #1c1c1c; 
  font-weight: 700;
}

.day-btn.hasData::after {
  content: '';
  width: 5px;
  height: 5px;
  background: var(--pastel-pink); 
  border-radius: 50%;
  position: absolute;
  bottom: 2px;
  left: 50%;
  transform: translateX(-50%);
}

.day-btn.selected.hasData::after {
  background: #1c1c1c; 
}
</style>