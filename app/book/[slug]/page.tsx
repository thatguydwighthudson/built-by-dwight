import { redirect } from 'next/navigation'
import { getMeetingType } from '@/lib/meeting-types.config'
import BookingFlow from './BookingFlow'

type PageProps = {
  params: { slug: string }
}

export default function BookSlugPage({ params }: PageProps) {
  const meeting = getMeetingType(params.slug)
  if (!meeting) {
    redirect('/book')
  }
  return <BookingFlow meeting={meeting} />
}
