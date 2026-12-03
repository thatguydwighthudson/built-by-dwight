import { generateTimeSlots } from '@/lib/booking-utils'

const MIN_NOTICE_MS = 24 * 60 * 60 * 1000

export type AvailabilitySlot = {
  time: string
  available: boolean
}

/** Convert a local date/time in an IANA timezone to a UTC instant. */
export function zonedTimeToUtc(dateStr: string, timeStr: string, timeZone: string): Date {
  const [y, mo, d] = dateStr.split('-').map(Number)
  const [h, mi] = timeStr.split(':').map(Number)
  let utc = new Date(Date.UTC(y, mo - 1, d, h, mi))

  for (let i = 0; i < 3; i++) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(utc)

    const get = (type: Intl.DateTimeFormatPartTypes) =>
      Number(parts.find((p) => p.type === type)?.value ?? 0)

    const ty = get('year')
    const tm = get('month')
    const td = get('day')
    const th = get('hour')
    const tmin = get('minute')

    const desired = Date.UTC(y, mo - 1, d, h, mi)
    const actual = Date.UTC(ty, tm - 1, td, th, tmin)
    utc = new Date(utc.getTime() + (desired - actual))
  }

  return utc
}

function overlaps(aStart: Date, aEnd: Date, bStart: Date, bEnd: Date): boolean {
  return aStart < bEnd && aEnd > bStart
}

export function buildAvailabilitySlots(
  date: string,
  timezone: string,
  durationMinutes: number,
  busyPeriods: Array<{ start: string; end: string }>,
): AvailabilitySlot[] {
  const slotTimes = generateTimeSlots()
  const minStart = new Date(Date.now() + MIN_NOTICE_MS)

  const busy = busyPeriods.map((p) => ({
    start: new Date(p.start),
    end: new Date(p.end),
  }))

  return slotTimes.map((time) => {
    const slotStart = zonedTimeToUtc(date, time, timezone)
    const slotEnd = new Date(slotStart.getTime() + durationMinutes * 60 * 1000)

    let available = true

    if (slotStart < minStart) {
      available = false
    }

    for (const period of busy) {
      if (overlaps(slotStart, slotEnd, period.start, period.end)) {
        available = false
        break
      }
    }

    return { time, available }
  })
}

/** UTC bounds covering an entire calendar day in the given timezone (for freebusy query). */
export function getDayBoundsUtc(date: string, timeZone: string): { timeMin: string; timeMax: string } {
  const dayStart = zonedTimeToUtc(date, '00:00', timeZone)
  const nextDate = addDays(date, 1)
  const dayEnd = zonedTimeToUtc(nextDate, '00:00', timeZone)
  return {
    timeMin: dayStart.toISOString(),
    timeMax: dayEnd.toISOString(),
  }
}

function addDays(dateStr: string, days: number): string {
  const [y, mo, d] = dateStr.split('-').map(Number)
  const dt = new Date(Date.UTC(y, mo - 1, d + days))
  return dt.toISOString().slice(0, 10)
}
