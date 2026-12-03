'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import '../book/book.css'
import { MEETING_TYPES } from '@/lib/meeting-types.config'

type Tab = 'bookings' | 'block' | 'types'

const PLACEHOLDER_BOOKINGS = [
  {
    id: '1',
    name: 'Jordan Lee',
    email: 'jordan@example.com',
    type: 'TalkCents Intro Call',
    datetime: 'Thu, Jun 12 · 2:00 PM ET',
  },
  {
    id: '2',
    name: 'Sam Rivera',
    email: 'sam@example.com',
    type: 'Get to Know Dwight',
    datetime: 'Fri, Jun 13 · 10:00 AM ET',
  },
]

const PLACEHOLDER_BLOCKS = [
  { id: '1', label: 'Vacation', range: 'Jul 4 – Jul 11, 2025' },
]

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [tab, setTab] = useState<Tab>('bookings')
  const [blockStart, setBlockStart] = useState('')
  const [blockEnd, setBlockEnd] = useState('')
  const [blockLabel, setBlockLabel] = useState('')
  const [blocks, setBlocks] = useState(PLACEHOLDER_BLOCKS)

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000'

  useEffect(() => {
    if (sessionStorage.getItem('admin_authenticated') === 'true') {
      setAuthenticated(true)
    }
  }, [])

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    const expected = process.env.NEXT_PUBLIC_ADMIN_PASSWORD
    if (!expected) {
      setAuthError('Admin password not configured. Set NEXT_PUBLIC_ADMIN_PASSWORD in .env.local.')
      return
    }
    if (password === expected) {
      sessionStorage.setItem('admin_authenticated', 'true')
      setAuthenticated(true)
      setAuthError('')
    } else {
      setAuthError('Incorrect password.')
    }
  }

  function handleLogout() {
    sessionStorage.removeItem('admin_authenticated')
    setAuthenticated(false)
    setPassword('')
  }

  if (!authenticated) {
    return (
      <div className="admin-gate">
        <div className="admin-gate-card">
          <h1>Admin</h1>
          <p>Enter the admin password to continue.</p>
          <form onSubmit={handleLogin}>
            <div className="form-field">
              <label htmlFor="admin-password">Password</label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
            {authError && <p className="admin-error">{authError}</p>}
            <button type="submit" className="book-btn book-btn-primary" style={{ marginTop: '1rem' }}>
              Sign in
            </button>
          </form>
          <p style={{ marginTop: '1.25rem', fontSize: 13, color: 'var(--text-3)' }}>
            <Link href="/">← Back to site</Link>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div>
          <h1 className="book-headline" style={{ marginBottom: 4 }}>
            Admin
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-3)' }}>Bookings, blocks, and meeting types</p>
        </div>
        <button type="button" className="book-btn book-btn-ghost" onClick={handleLogout}>
          Sign out
        </button>
      </header>

      <div className="admin-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          className={`admin-tab ${tab === 'bookings' ? 'active' : ''}`}
          onClick={() => setTab('bookings')}
        >
          Upcoming bookings
        </button>
        <button
          type="button"
          role="tab"
          className={`admin-tab ${tab === 'block' ? 'active' : ''}`}
          onClick={() => setTab('block')}
        >
          Block time
        </button>
        <button
          type="button"
          role="tab"
          className={`admin-tab ${tab === 'types' ? 'active' : ''}`}
          onClick={() => setTab('types')}
        >
          Meeting types
        </button>
      </div>

      {tab === 'bookings' && (
        <div className="admin-panel">
          <p className="book-section-label" style={{ marginBottom: '1rem' }}>
            Next 30 days (placeholder)
          </p>
          <div className="admin-list">
            {PLACEHOLDER_BOOKINGS.map((b) => (
              <div key={b.id} className="admin-list-item">
                <div className="admin-list-item-info">
                  <h4>{b.name}</h4>
                  <p>
                    {b.email} · {b.type}
                  </p>
                  <p>{b.datetime}</p>
                </div>
                <button type="button" className="book-btn book-btn-danger" style={{ width: 'auto', flex: 'none' }}>
                  Cancel
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'block' && (
        <div className="admin-panel">
          <p className="book-section-label" style={{ marginBottom: '1rem' }}>
            Block date range
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!blockStart || !blockEnd) return
              const label = blockLabel.trim() || 'Blocked'
              setBlocks((prev) => [
                ...prev,
                {
                  id: String(Date.now()),
                  label,
                  range: `${blockStart} – ${blockEnd}`,
                },
              ])
              setBlockStart('')
              setBlockEnd('')
              setBlockLabel('')
            }}
          >
            <div className="admin-form-row">
              <div className="form-field">
                <label htmlFor="block-start">Start date</label>
                <input
                  id="block-start"
                  type="date"
                  value={blockStart}
                  onChange={(e) => setBlockStart(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="block-end">End date</label>
                <input
                  id="block-end"
                  type="date"
                  value={blockEnd}
                  onChange={(e) => setBlockEnd(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="block-label">Label (optional)</label>
              <input
                id="block-label"
                type="text"
                value={blockLabel}
                onChange={(e) => setBlockLabel(e.target.value)}
                placeholder="e.g. Vacation"
              />
            </div>
            <button type="submit" className="book-btn book-btn-primary">
              Block dates
            </button>
          </form>

          {blocks.length > 0 && (
            <>
              <p className="book-section-label" style={{ marginTop: '1.5rem', marginBottom: '0.75rem' }}>
                Active blocks
              </p>
              <div className="admin-list">
                {blocks.map((b) => (
                  <div key={b.id} className="admin-list-item">
                    <div className="admin-list-item-info">
                      <h4>[BLOCKED] {b.label}</h4>
                      <p>{b.range}</p>
                    </div>
                    <button
                      type="button"
                      className="book-btn book-btn-ghost"
                      style={{ width: 'auto', flex: 'none' }}
                      onClick={() => setBlocks((prev) => prev.filter((x) => x.id !== b.id))}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {tab === 'types' && (
        <div className="admin-panel">
          <p className="admin-note" style={{ marginTop: 0, marginBottom: '1.25rem' }}>
            Edit meeting types in <code>lib/meeting-types.config.ts</code> and redeploy.
          </p>
          {MEETING_TYPES.map((meeting) => {
            const link = `${baseUrl}/book/${meeting.slug}`
            const isTalkCents = meeting.slug === 'talkcents'
            return (
              <div
                key={meeting.slug}
                className="admin-meeting-row"
                style={
                  isTalkCents
                    ? {
                        background: 'rgba(200, 169, 126, 0.06)',
                        margin: '0 -1.5rem',
                        padding: '1rem 1.5rem',
                        borderRadius: 'var(--radius)',
                      }
                    : undefined
                }
              >
                <div>
                  <h4 style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}>{meeting.name}</h4>
                  <p style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 6 }}>
                    {meeting.duration} min · {meeting.tags.join(', ')}
                  </p>
                  <a href={link} className="admin-link" target="_blank" rel="noopener noreferrer">
                    {link}
                  </a>
                  {isTalkCents && (
                    <p style={{ fontSize: 12, color: 'var(--accent)', marginTop: 6 }}>
                      TalkCents app booking link — pre-fills agenda
                    </p>
                  )}
                </div>
                <button type="button" className="book-btn book-btn-ghost" style={{ width: 'auto', flex: 'none' }} disabled>
                  Edit
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
