'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import ProgressSteps from '@/components/book/ProgressSteps'
import BookingCalendar from '@/components/book/BookingCalendar'
import BookingSummary from '@/components/book/BookingSummary'
import type { MeetingType } from '@/lib/meeting-types.config'
import { formatTime12 } from '@/lib/booking-utils'

type AvailabilitySlot = {
  time: string
  available: boolean
}

type BookingFlowProps = {
  meeting: MeetingType
}

export default function BookingFlow({ meeting }: BookingFlowProps) {
  const router = useRouter()
  const timezone = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    []
  )

  const [step, setStep] = useState<2 | 3>(2)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [agenda, setAgenda] = useState(meeting.prefilledAgenda ?? '')

  const [slots, setSlots] = useState<AvailabilitySlot[]>([])
  const [slotsLoading, setSlotsLoading] = useState(false)
  const [slotsError, setSlotsError] = useState<string | null>(null)

  useEffect(() => {
    if (!selectedDate) {
      setSlots([])
      setSlotsError(null)
      return
    }

    const controller = new AbortController()

    async function fetchAvailability() {
      setSlotsLoading(true)
      setSlotsError(null)
      setSelectedTime(null)

      try {
        const params = new URLSearchParams({
          date: selectedDate!,
          timezone,
          duration: String(meeting.duration),
        })
        const res = await fetch(`/api/availability?${params}`, {
          signal: controller.signal,
        })
        const data = await res.json()

        if (!res.ok) {
          setSlots([])
          setSlotsError(data.error ?? 'Could not load available times.')
          return
        }

        setSlots(data.slots ?? [])
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        setSlots([])
        setSlotsError('Could not load available times. Please try again.')
      } finally {
        setSlotsLoading(false)
      }
    }

    fetchAvailability()
    return () => controller.abort()
  }, [selectedDate, timezone, meeting.duration])

  function handleDateSelect(date: string) {
    setSelectedDate(date)
    setSelectedTime(null)
  }

  function handleContinueToInfo() {
    if (selectedDate && selectedTime) {
      setStep(3)
    }
  }

  function handleConfirm() {
    if (!selectedDate || !selectedTime || !name.trim() || !email.trim()) return

    const params = new URLSearchParams({
      slug: meeting.slug,
      name: name.trim(),
      email: email.trim(),
      date: selectedDate,
      time: selectedTime,
      timezone,
      ...(agenda.trim() ? { agenda: agenda.trim() } : {}),
    })

    router.push(`/book/confirm?${params.toString()}`)
  }

  if (step === 2) {
    return (
      <main className="book-main">
        <ProgressSteps current={2} />
        <h1 className="book-headline">{meeting.name}</h1>
        <p className="book-subhead">{meeting.description}</p>

        <p className="book-section-label">Select a date</p>
        <BookingCalendar selectedDate={selectedDate} onSelectDate={handleDateSelect} />

        {selectedDate && (
          <>
            <p className="book-section-label">Select a time</p>
            <p className="timezone-note">Times shown in {timezone}</p>

            {slotsError && <p className="book-error">{slotsError}</p>}

            {slotsLoading ? (
              <p className="timezone-note" style={{ padding: '1rem 0' }}>
                Loading available times…
              </p>
            ) : (
              <div className="time-slots">
                {slots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    className={`time-slot ${selectedTime === slot.time ? 'selected' : ''} ${!slot.available ? 'unavailable' : ''}`}
                    disabled={!slot.available}
                    onClick={() => slot.available && setSelectedTime(slot.time)}
                  >
                    {formatTime12(slot.time)}
                  </button>
                ))}
              </div>
            )}

            {!slotsLoading && !slotsError && slots.length > 0 && slots.every((s) => !s.available) && (
              <p className="timezone-note">No times available on this date. Try another day.</p>
            )}

            {selectedTime && (
              <button type="button" className="book-btn book-btn-primary" onClick={handleContinueToInfo}>
                Continue
              </button>
            )}
          </>
        )}
      </main>
    )
  }

  return (
    <main className="book-main">
      <ProgressSteps current={3} />
      <h1 className="book-headline">Your info</h1>
      <p className="book-subhead">Almost done — confirm your details below.</p>

      {selectedDate && selectedTime && (
        <BookingSummary
          meeting={meeting}
          date={selectedDate}
          time={selectedTime}
          timezone={timezone}
        />
      )}

      <form
        className="book-form"
        onSubmit={(e) => {
          e.preventDefault()
          handleConfirm()
        }}
      >
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
          />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
        <div className="form-field">
          <label htmlFor="agenda">What&apos;s on your mind?</label>
          <textarea
            id="agenda"
            value={agenda}
            onChange={(e) => setAgenda(e.target.value)}
            placeholder="Anything you'd like to share before the call..."
          />
        </div>
        <div className="book-btn-row">
          <button
            type="button"
            className="book-btn book-btn-ghost"
            onClick={() => setStep(2)}
          >
            Back
          </button>
          <button
            type="submit"
            className="book-btn book-btn-primary"
            disabled={!name.trim() || !email.trim()}
          >
            Confirm booking
          </button>
        </div>
      </form>
    </main>
  )
}
