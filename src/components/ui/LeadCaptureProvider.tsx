'use client'

import { createContext, useContext, useState } from 'react'
import LeadCaptureModal from './LeadCaptureModal'

interface LeadCaptureCtx {
  openModal: () => void
  closeModal: () => void
}

const Ctx = createContext<LeadCaptureCtx>({ openModal: () => {}, closeModal: () => {} })

export function useLeadCapture() {
  return useContext(Ctx)
}

export default function LeadCaptureProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Ctx.Provider value={{ openModal: () => setIsOpen(true), closeModal: () => setIsOpen(false) }}>
      {children}
      <LeadCaptureModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </Ctx.Provider>
  )
}
