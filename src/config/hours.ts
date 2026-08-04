export type DayHours = { open: string; close: string } | null

// 0 = Sunday ... 6 = Saturday, matching Date#getDay()
export const HOURS: Record<number, DayHours> = {
  0: { open: '18:00', close: '21:30' },
  1: { open: '16:00', close: '21:30' },
  2: { open: '16:00', close: '21:30' },
  3: { open: '16:00', close: '21:30' },
  4: { open: '16:00', close: '21:30' },
  5: { open: '16:00', close: '22:00' },
  6: { open: '16:00', close: '22:00' },
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const SHORT_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export type OpenStatus =
  | { open: true; closesAt: string }
  | { open: false; opensAt: string; opensDay: 'today' | (typeof DAY_NAMES)[number] }

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function londonNow(date: Date): { weekday: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)

  const map: Record<string, string> = {}
  for (const part of parts) map[part.type] = part.value

  return {
    weekday: SHORT_WEEKDAYS.indexOf(map.weekday),
    minutes: Number(map.hour) * 60 + Number(map.minute),
  }
}

/**
 * Trading status for `date` (defaults to now), evaluated in Europe/London
 * regardless of the runtime's local timezone.
 */
export function isOpenNow(date: Date = new Date()): OpenStatus {
  const { weekday, minutes } = londonNow(date)

  const today = HOURS[weekday]
  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return { open: true, closesAt: today.close }
  }

  if (today && minutes < toMinutes(today.open)) {
    return { open: false, opensAt: today.open, opensDay: 'today' }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const dayIndex = (weekday + offset) % 7
    const hours = HOURS[dayIndex]
    if (!hours) continue
    return { open: false, opensAt: hours.open, opensDay: DAY_NAMES[dayIndex] }
  }

  throw new Error('No opening hours configured for any day')
}
