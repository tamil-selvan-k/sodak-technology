import { permanentRedirect } from 'next/navigation'

interface Props {
  params: { slug: string }
}

export default function LegacyMentorProfileRedirect({ params }: Props) {
  permanentRedirect('/mentors/' + encodeURIComponent(params.slug.trim()))
}
