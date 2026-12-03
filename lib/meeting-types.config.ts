export type MeetingType = {
  slug: string
  name: string
  duration: number
  description: string
  tags: string[]
  prefilledAgenda?: string
  accentColor?: string
}

export const MEETING_TYPES: MeetingType[] = [
  {
    slug: 'intro',
    name: 'Get to Know Dwight',
    duration: 30,
    description:
      "A casual conversation. Whether you're curious about TalkCents, want to talk shop, or just want to connect.",
    tags: ['General', '30 min'],
  },
  {
    slug: 'talkcents',
    name: 'TalkCents Intro Call',
    duration: 30,
    description: "Let's talk about where you're at financially and how TalkCents might help.",
    tags: ['TalkCents', '30 min'],
    prefilledAgenda: "I'd love to learn more about TalkCents and where I'm at with money.",
  },
  {
    slug: 'consulting',
    name: 'Consulting Chat',
    duration: 30,
    description:
      "Want to talk through a product, technical challenge, or startup idea? Let's get into it.",
    tags: ['Consulting', '30 min'],
  },
]

export function getMeetingType(slug: string): MeetingType | undefined {
  return MEETING_TYPES.find((m) => m.slug === slug)
}
