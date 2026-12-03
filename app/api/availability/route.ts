import { NextRequest, NextResponse } from 'next/server'
import { buildAvailabilitySlots, getDayBoundsUtc } from '@/lib/availability'
import { CALENDAR_ID, getCalendarClient } from '@/lib/google-calendar'

export const dynamic = 'force-dynamic'

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const date = searchParams.get('date')
    const timezone = searchParams.get('timezone')
    const durationParam = searchParams.get('duration')

    if (!date || !DATE_RE.test(date)) {
      return NextResponse.json(
        { error: 'Invalid or missing date. Use YYYY-MM-DD.', code: 'INVALID_DATE' },
        { status: 400 },
      )
    }

    if (!timezone) {
      return NextResponse.json(
        { error: 'Missing timezone. Use an IANA timezone string.', code: 'INVALID_TIMEZONE' },
        { status: 400 },
      )
    }

    try {
      Intl.DateTimeFormat(undefined, { timeZone: timezone })
    } catch {
      return NextResponse.json(
        { error: 'Invalid timezone.', code: 'INVALID_TIMEZONE' },
        { status: 400 },
      )
    }

    const duration = durationParam ? Number(durationParam) : 30
    if (!Number.isFinite(duration) || duration <= 0) {
      return NextResponse.json(
        { error: 'Invalid duration.', code: 'INVALID_DURATION' },
        { status: 400 },
      )
    }

    if (
      !process.env.GOOGLE_CLIENT_ID ||
      !process.env.GOOGLE_CLIENT_SECRET ||
      !process.env.GOOGLE_REFRESH_TOKEN ||
      !process.env.GOOGLE_CALENDAR_ID
    ) {
      return NextResponse.json(
        {
          error: 'Google Calendar is not configured. Add credentials to .env.local.',
          code: 'CALENDAR_NOT_CONFIGURED',
        },
        { status: 503 },
      )
    }

    const calendar = getCalendarClient()
    const { timeMin, timeMax } = getDayBoundsUtc(date, timezone)

    const freebusyRes = await calendar.freebusy.query({
      requestBody: {
        timeMin,
        timeMax,
        timeZone: timezone,
        items: [{ id: CALENDAR_ID }],
      },
    })

    const busyRaw = freebusyRes.data.calendars?.[CALENDAR_ID]?.busy ?? []
    const busyPeriods = busyRaw
      .filter((b): b is { start: string; end: string } => Boolean(b.start && b.end))
      .map((b) => ({ start: b.start!, end: b.end! }))

    const slots = buildAvailabilitySlots(date, timezone, duration, busyPeriods)

    return NextResponse.json({ slots, timezone })
  } catch (err) {
    console.error('[availability]', err)
    const message = err instanceof Error ? err.message : 'Failed to fetch availability'
    return NextResponse.json(
      { error: message, code: 'AVAILABILITY_ERROR' },
      { status: 500 },
    )
  }
}
