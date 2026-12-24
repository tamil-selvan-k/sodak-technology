'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

const revealVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
}

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function ScrollReveal({ children, className, delay = 0 }: ScrollRevealProps) {
  const reduceMotion = useReducedMotion()
  const variants = reduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : revealVariants

  return (
    <motion.div
      variants={variants}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: reduceMotion ? 0 : 0.68, ease: [0.22, 1, 0.36, 1], delay: reduceMotion ? 0 : delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface StaggerContainerProps {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  staggerDelay?: number
}

export function StaggerContainer({ children, className, style, staggerDelay = 0.08 }: StaggerContainerProps) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: reduceMotion ? 0 : staggerDelay,
          },
        },
      }}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

export default ScrollReveal
