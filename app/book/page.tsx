import Link from 'next/link'
import ProgressSteps from '@/components/book/ProgressSteps'
import { MEETING_TYPES } from '@/lib/meeting-types.config'

export default function BookPage() {
  return (
    <main className="book-main">
      <ProgressSteps current={1} />
      <h1 className="book-headline">What&apos;s on your mind?</h1>
      <p className="book-subhead">Pick a conversation type — all calls are 30 minutes.</p>

      <div className="meeting-grid">
        {MEETING_TYPES.map((meeting) => (
          <Link key={meeting.slug} href={`/book/${meeting.slug}`} className="meeting-card">
            <div className="meeting-card-top">
              <h2 className="meeting-card-name">{meeting.name}</h2>
              <span className="meeting-card-duration">{meeting.duration} min</span>
            </div>
            <p className="meeting-card-desc">{meeting.description}</p>
            <div className="meeting-card-tags">
              {meeting.tags.map((tag) => (
                <span key={tag} className="meeting-tag">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
