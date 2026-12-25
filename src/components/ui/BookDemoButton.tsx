'use client'

import { useLeadCapture } from './LeadCaptureProvider'

interface Props {
  className?: string
  children?: React.ReactNode
}

export default function BookDemoButton({
  className = 'btn btn-gold',
  children = 'Book a Free Demo →',
}: Props) {
  const { openModal } = useLeadCapture()
  return (
    <button className={className} onClick={openModal}>
      {children}
    </button>
  )
}
