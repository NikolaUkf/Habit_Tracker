import { addDays, toISODate } from '@/utils/date'


export function calcStreak(dates: string[], today: string = toISODate()): number {
  const done = new Set(dates)
  let cursor = done.has(today) ? today : addDays(today, -1)
  let streak = 0

  while (done.has(cursor)) {
    streak++
    cursor = addDays(cursor, -1)
  }
  return streak
}