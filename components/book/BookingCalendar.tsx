'use client'

import { useMemo, useState } from 'react'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

type BookingCalendarProps = {
  selectedDate: string | null
  onSelectDate: (date: string) => void
}

function formatDateKey(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, '0')
  const d = String(day).padStart(2, '0')
  return `${year}-${m}-${d}`
}

function isWeekend(date: Date): boolean {
  const day = date.getDay()
  return day === 0 || day === 6
}

function isPast(date: Date): boolean {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d < today
}

export default function BookingCalendar({ selectedDate, onSelectDate }: BookingCalendarProps) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  const canGoPrev =
    viewYear > today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth > today.getMonth())

  const days = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1)
    const startOffset = firstDay.getDay()
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
    const cells: Array<{ key: string; day: number | null; disabled: boolean }> = []

    for (let i = 0; i < startOffset; i++) {
      cells.push({ key: `empty-${i}`, day: null, disabled: true })
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(viewYear, viewMonth, d)
      const key = formatDateKey(viewYear, viewMonth, d)
      const disabled = isPast(date) || isWeekend(date)
      cells.push({ key, day: d, disabled })
    }

    return cells
  }, [viewYear, viewMonth])

  function prevMonth() {
    if (!canGoPrev) return
    if (viewMonth === 0) {
      setViewMonth(11)
      setViewYear((y) => y - 1)
    } else {
      setViewMonth((m) => m - 1)
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0)
      setViewYear((y) => y + 1)
    } else {
      setViewMonth((m) => m + 1)
    }
  }

  return (
    <div className="calendar-wrap">
      <div className="calendar-header">
        <button
          type="button"
          className="calendar-nav-btn"
          onClick={prevMonth}
          disabled={!canGoPrev}
          aria-label="Previous month"
        >
          ‹
        </button>
        <span className="calendar-month">{monthLabel}</span>
        <button type="button" className="calendar-nav-btn" onClick={nextMonth} aria-label="Next month">
          ›
        </button>
      </div>
      <div className="calendar-weekdays">
        {WEEKDAYS.map((d) => (
          <span key={d} className="calendar-weekday">
            {d}
          </span>
        ))}
      </div>
      <div className="calendar-days">
        {days.map((cell) => {
          if (cell.day === null) {
            return <span key={cell.key} className="calendar-day empty" />
          }
          const dateKey = cell.key
          const selected = selectedDate === dateKey
          return (
            <button
              key={cell.key}
              type="button"
              className={`calendar-day ${cell.disabled ? 'disabled' : ''} ${selected ? 'selected' : ''}`}
              disabled={cell.disabled}
              onClick={() => onSelectDate(dateKey)}
            >
              {cell.day}
            </button>
          )
        })}
      </div>
    </div>
  )
}
