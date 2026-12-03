/** Generate 30-min slots from 9:00 AM to 4:30 PM (last slot ends at 5:00 PM). */
export function generateTimeSlots(): string[] {
  const slots: string[] = []
  for (let hour = 9; hour <= 16; hour++) {
    for (const minute of [0, 30]) {
      if (hour === 16 && minute === 30) break
      slots.push(`${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`)
    }
  }
  return slots
}

export function formatTime12(time24: string): string {
  const [h, m] = time24.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 || 12
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

export function formatDateLong(dateStr: string): string {
  const [y, mo, d] = dateStr.split('-').map(Number)
  return new Date(y, mo - 1, d).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}
