'use client'

import { useState } from 'react'
import Link from 'next/link'
import BookingSummary from '@/components/book/BookingSummary'
import { getMeetingType } from '@/lib/meeting-types.config'

const DEMO_BOOKING = {
  meeting: getMeetingType('intro')!,
  name: 'Alex Morgan',
  email: 'alex@example.com',
  date: (() => {
    const d = new Date()
    d.setDate(d.getDate() + 3)
    while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1)
    return d.toISOString().slice(0, 10)
  })(),
  time: '10:00',
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
}

export default function ManageBookingPage() {
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [cancelled, setCancelled] = useState(false)

  const booking = DEMO_BOOKING

  if (cancelled) {
    return (
      <main className="book-main">
        <h1 className="book-headline">Booking cancelled</h1>
        <p className="book-subhead">
          Your call has been cancelled. A confirmation email would be sent in a live environment.
        </p>
        <Link href="/book" className="book-btn book-btn-primary">
          Book another call
        </Link>
      </main>
    )
  }

  return (
    <main className="book-main">
      <h1 className="book-headline">Manage booking</h1>
      <p className="book-subhead">View or update your upcoming call with Dwight.</p>

      <BookingSummary
        meeting={booking.meeting}
        date={booking.date}
        time={booking.time}
        timezone={booking.timezone}
      />

      <div className="summary-card" style={{ marginBottom: '1rem' }}>
        <div className="summary-row">
          <span className="summary-label">Name</span>
          <span className="summary-value">{booking.name}</span>
        </div>
        <div className="summary-row">
          <span className="summary-label">Email</span>
          <span className="summary-value">{booking.email}</span>
        </div>
      </div>

      <div className="manage-actions">
        <Link href={`/book/${booking.meeting.slug}`} className="book-btn book-btn-primary">
          Reschedule
        </Link>
        <button
          type="button"
          className="book-btn book-btn-danger"
          onClick={() => setShowCancelModal(true)}
        >
          Cancel booking
        </button>
      </div>

      {showCancelModal && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="cancel-title">
          <div className="modal">
            <h3 id="cancel-title">Cancel this booking?</h3>
            <p>
              This will remove your call from the calendar. You can always book again later.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="book-btn book-btn-ghost"
                onClick={() => setShowCancelModal(false)}
              >
                Keep booking
              </button>
              <button
                type="button"
                className="book-btn book-btn-danger"
                onClick={() => {
                  setShowCancelModal(false)
                  setCancelled(true)
                }}
              >
                Cancel booking
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
