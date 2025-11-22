'use client'

import { motion } from 'framer-motion'

interface SectionWrapperProps {
  children: React.ReactNode
  className?: string
  id?: string
}

export const SectionWrapper = ({ children, className = '', id }: SectionWrapperProps) => (
  <motion.section
    id={id}
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true, amount: 0.3 }}
    className={className}
  >
    {children}
  </motion.section>
)

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  href?: string
  className?: string
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  className = '',
}: ButtonProps) => {
  const baseClasses = 'rounded-lg font-semibold transition-all duration-300 transform hover:scale-105'

  const variants = {
    primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-lg hover:shadow-primary-500/50',
    secondary: 'border-2 border-primary-500 text-primary-400 hover:bg-primary-500/10',
    ghost: 'text-primary-400 hover:text-primary-300',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const buttonClasses = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <a href={href} className={buttonClasses}>
        {children}
      </a>
    )
  }

  return (
    <motion.button whileTap={{ scale: 0.95 }} onClick={onClick} className={buttonClasses}>
      {children}
    </motion.button>
  )
}

interface CardProps {
  children: React.ReactNode
  className?: string
}

export const Card = ({ children, className = '' }: CardProps) => (
  <motion.div
    whileHover={{ y: -5 }}
    className={`p-6 rounded-lg bg-gradient-to-br from-dark-800/50 to-dark-900/50 border border-primary-500/20 hover:border-primary-500/50 transition-all ${className}`}
  >
    {children}
  </motion.div>
)

interface BadgeProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'success' | 'warning'
}

export const Badge = ({ children, variant = 'primary' }: BadgeProps) => {
  const variants = {
    primary: 'bg-primary-500/20 text-primary-400 border-primary-500/30',
    secondary: 'bg-dark-700/50 text-dark-300 border-dark-600',
    success: 'bg-green-500/20 text-green-400 border-green-500/30',
    warning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${variants[variant]}`}>
      {children}
    </span>
  )
}
