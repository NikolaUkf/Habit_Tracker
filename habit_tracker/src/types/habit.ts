export type HabitCategory = 'Zdravie' | 'Pohyb' | 'Sústredenie' | 'Myseľ' | 'Osobné'
export type HabitColor = 'pink' | 'blue' | 'yellow' | 'green'
export type PartOfDay = 'Ráno' | 'Doobeda' | 'Poobede' | 'Večer'

export interface Habit {
  id: number
  title: string
  category: HabitCategory
  partOfDay: PartOfDay
  xp: number
  targetCount: number
  time: string
  color: HabitColor
  note: string
  completedDates: string[]
  countsByDate: Record<string, number>
}

export type HabitPayload = Omit<Habit, 'id' | 'completedDates' | 'countsByDate'>