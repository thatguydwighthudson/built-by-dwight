'use client'

import { Suspense, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import BookingSummary from '@/components/book/BookingSummary'
import { getMeetingType } from '@/lib/meeting-types.config'

function ConfirmContent() {
  const searchParams = useSearchParams()

  const booking = useMemo(() => {
    const slug = searchParams.get('slug')
    const name = searchParams.get('name')
    const email = searchParams.get('email')
    const date = searchParams.get('date')
    const time = searchParams.get('time')
    const timezone = searchParams.get('timezone')
    const agenda = searchParams.get('agenda') ?? ''

    if (!slug || !name || !email || !date || !time || !timezone) return null

    const meeting = getMeetingType(slug)
    if (!meeting) return null

    return { meeting, name, email, date, time, timezone, agenda }
  }, [searchParams])

  useEffect(() => {
    if (booking) {
      sessionStorage.setItem('lastBooking', JSON.stringify(booking))
    }
  }, [booking])

  if (!booking) {
    return (
      <main className="book-main">
        <h1 className="book-headline">Booking not found</h1>
        <p className="book-subhead">Something went wrong. Please try booking again.</p>
        <Link href="/book" className="book-btn book-btn-primary">
          Book a call
        </Link>
      </main>
    )
  }

  return (
    <main className="book-main">
      <div className="confirm-icon" aria-hidden>
        ✓
      </div>
      <h1 className="book-headline">You&apos;re booked.</h1>
      <p className="book-subhead">
        Thanks, {booking.name}. Your {booking.meeting.name} is confirmed.
      </p>

      <BookingSummary
        meeting={booking.meeting}
        date={booking.date}
        time={booking.time}
        timezone={booking.timezone}
      />

      <p className="confirm-placeholder">
        A Google Meet link and calendar invite are on their way to{' '}
        <strong>{booking.email}</strong>
      </p>

      <div className="confirm-actions">
        <Link href="/book/manage/demo" className="book-btn book-btn-primary">
          Manage this booking
        </Link>
        <Link href="/book" className="book-btn book-btn-ghost">
          Book another call
        </Link>
      </div>
    </main>
  )
}

export default function ConfirmPage() {
  return (
    <Suspense
      fallback={
        <main className="book-main">
          <p className="book-subhead">Loading…</p>
        </main>
      }
    >
      <ConfirmContent />
    </Suspense>
  )
}
