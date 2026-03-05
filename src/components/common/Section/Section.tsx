import { ReactNode } from 'react'
import Container from '../../layout/Container/Container'
import { SectionVariant, ContainerSize } from '../../../types'
import styles from './Section.module.css'

interface SectionProps {
  children: ReactNode
  title?: string
  subtitle?: string
  variant?: SectionVariant
  centered?: boolean
  id?: string
  containerSize?: ContainerSize
  className?: string
}

function Section({
  children,
  title,
  subtitle,
  variant = 'light',
  centered = false,
  id,
  containerSize,
  className = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={[styles.section, styles[`section--${variant}`], className].filter(Boolean).join(' ')}
    >
      <Container size={containerSize}>
        {(title || subtitle) && (
          <div className={[styles['section__header'], centered ? styles['section__header--centered'] : ''].filter(Boolean).join(' ')}>
            {title && <h2 className={styles['section__title']}>{title}</h2>}
            {subtitle && <p className={styles['section__subtitle']}>{subtitle}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  )
}

export default Section
