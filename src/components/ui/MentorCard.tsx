'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface Mentor {
  name: string
  slug: string
  photoUrl?: string | null
  designation?: string | null
  currentCompany?: string | null
  expertiseTags?: string[]
  yearsExperience?: number | null
}

export default function MentorCard({
  mentor,
  focusable = true,
}: {
  mentor: Mentor
  focusable?: boolean
}) {
  const [imgError, setImgError] = useState(false)
  const showPhoto = Boolean(mentor.photoUrl) && !imgError

  return (
    <article className="sodak-mentor-card">
      <Link
        href={`/mentors/${mentor.slug}`}
        className="sodak-mentor-card-link"
        tabIndex={focusable ? 0 : -1}
        aria-label={`View ${mentor.name}'s mentor profile`}
      >
        <div className="sodak-mentor-card-image">
          {showPhoto ? (
            <Image
              src={mentor.photoUrl!}
              alt={`Portrait of ${mentor.name}`}
              fill
              sizes="(max-width: 560px) 84vw, (max-width: 850px) 46vw, 31vw"
              className="sodak-mentor-photo"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="sodak-mentor-photo-fallback" aria-hidden="true">
              <span>{mentor.name.charAt(0).toUpperCase()}</span>
            </div>
          )}
          <span className="sodak-mentor-photo-tag">Industry mentor</span>
          <span className="sodak-mentor-photo-arrow" aria-hidden="true">↗</span>
        </div>
        <div className="sodak-mentor-card-body">
          <div className="sodak-mentor-card-heading">
            <div>
              <h3>{mentor.name}</h3>
              {mentor.designation && <p>{mentor.designation}</p>}
            </div>
            {mentor.yearsExperience ? (
              <span className="sodak-mentor-experience">{mentor.yearsExperience}+ yrs</span>
            ) : null}
          </div>
          {mentor.currentCompany && (
            <span className="sodak-mentor-company">{mentor.currentCompany}</span>
          )}
          {mentor.expertiseTags && mentor.expertiseTags.length > 0 && (
            <div className="sodak-mentor-tags">
              {mentor.expertiseTags.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}
            </div>
          )}
          <span className="sodak-mentor-profile-link">View mentor profile <b aria-hidden="true">→</b></span>
        </div>
      </Link>
    </article>
  )
}