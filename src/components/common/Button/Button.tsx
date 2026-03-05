import { ReactNode, ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { ButtonVariant, ButtonSize } from '../../../types'
import styles from './Button.module.css'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  to?: string
  href?: string
  disabled?: boolean
  className?: string
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  disabled = false,
  className = '',
  onClick,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = [styles.btn, styles[`btn--${variant}`], styles[`btn--${size}`], disabled ? styles['btn--disabled'] : '', className].filter(Boolean).join(' ')

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick} {...rest}>
      {children}
    </button>
  )
}

export default Button
