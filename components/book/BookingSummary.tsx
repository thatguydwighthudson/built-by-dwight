import type { MeetingType } from '@/lib/meeting-types.config'
import { formatDateLong, formatTime12 } from '@/lib/booking-utils'

type BookingSummaryProps = {
  meeting: MeetingType
  date: string
  time: string
  timezone: string
}

export default function BookingSummary({ meeting, date, time, timezone }: BookingSummaryProps) {
  return (
    <div className="summary-card">
      <p className="summary-card-title">Booking summary</p>
      <div className="summary-row">
        <span className="summary-label">Meeting</span>
        <span className="summary-value">{meeting.name}</span>
      </div>
      <div className="summary-row">
        <span className="summary-label">Date</span>
        <span className="summary-value">{formatDateLong(date)}</span>
      </div>
      <div className="summary-row">
        <span className="summary-label">Time</span>
        <span className="summary-value">{formatTime12(time)}</span>
      </div>
      <div className="summary-row">
        <span className="summary-label">Duration</span>
        <span className="summary-value">{meeting.duration} min</span>
      </div>
      <div className="summary-row">
        <span className="summary-label">Timezone</span>
        <span className="summary-value">{timezone}</span>
      </div>
    </div>
  )
}
