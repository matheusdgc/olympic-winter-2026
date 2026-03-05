import { ReactNode } from 'react'
import { BadgeVariant } from '../../../types'
import styles from './Badge.module.css'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const cls = [styles.badge, styles[`badge--${variant}`], className].filter(Boolean).join(' ')
  return (
    <span className={cls}>
      {children}
    </span>
  )
}

export default Badge
