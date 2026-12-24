import { permanentRedirect } from 'next/navigation'

export default function LegacyMentorRedirect() {
  permanentRedirect('/mentors')
}
