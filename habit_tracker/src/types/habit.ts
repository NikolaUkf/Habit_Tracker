export type Frequency = 'daily' | 'weekly'

export interface Habit {
  id: string
  name: string
  description?: string
  icon: string 
  color: string 
  frequency: Frequency
  targetPerWeek?: number 
  createdAt: string 
  archived: boolean
}

export type NewHabit = Omit<Habit, 'id' | 'createdAt' | 'archived'>

export interface HabitLog {
  habitId: string
  date: string 
}