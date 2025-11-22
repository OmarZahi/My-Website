'use client'

import { motion } from 'framer-motion'

interface FadeInProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  className?: string
}

export const FadeIn = ({
  children,
  delay = 0,
  duration = 0.5,
  className = '',
}: FadeInProps) => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ delay, duration }}
    viewport={{ once: true, amount: 0.3 }}
    className={className}
  >
    {children}
  </motion.div>
)

interface SlideUpProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  className?: string
}

export const SlideUp = ({
  children,
  delay = 0,
  duration = 0.5,
  className = '',
}: SlideUpProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration }}
    viewport={{ once: true, amount: 0.3 }}
    className={className}
  >
    {children}
  </motion.div>
)

interface ScaleInProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  className?: string
}

export const ScaleIn = ({
  children,
  delay = 0,
  duration = 0.5,
  className = '',
}: ScaleInProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration }}
    viewport={{ once: true, amount: 0.3 }}
    className={className}
  >
    {children}
  </motion.div>
)

interface HoverScaleProps {
  children: React.ReactNode
  scale?: number
  className?: string
}

export const HoverScale = ({
  children,
  scale = 1.05,
  className = '',
}: HoverScaleProps) => (
  <motion.div
    whileHover={{ scale }}
    transition={{ type: 'spring', stiffness: 300, damping: 10 }}
    className={className}
  >
    {children}
  </motion.div>
)
