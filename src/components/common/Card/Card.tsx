import { Link } from 'react-router-dom'
import Badge from '../Badge/Badge'
import { BadgeVariant } from '../../../types'
import styles from './Card.module.css'

type CardVariant = 'default' | 'horizontal' | 'featured'

interface CardProps {
  title: string
  description?: string
  image?: string
  imageAlt?: string
  imageCaption?: string
  badge?: string
  badgeVariant?: BadgeVariant
  to?: string
  linkLabel?: string
  variant?: CardVariant
  className?: string
}

function Card({
  title,
  description,
  image,
  imageAlt = '',
  imageCaption,
  badge,
  badgeVariant = 'primary',
  to,
  linkLabel = 'Ver mais →',
  variant = 'default',
  className = '',
}: CardProps) {
  const inner = (
    <>
      {image && (
        <div className={styles['card__image-wrapper']}>
          <img src={image} alt={imageAlt} className={styles['card__image']} loading="lazy" />
          {imageCaption && (
            <figcaption className={styles['card__image-caption']}>{imageCaption}</figcaption>
          )}
        </div>
      )}
      <div className={styles['card__body']}>
        {badge && <Badge variant={badgeVariant} className={styles['card__badge']}>{badge}</Badge>}
        <h3 className={styles['card__title']}>{title}</h3>
        {description && <p className={styles['card__description']}>{description}</p>}
        {to && <span className={styles['card__link']}>{linkLabel}</span>}
      </div>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={[styles.card, styles[`card--${variant}`], styles['card--clickable'], className].filter(Boolean).join(' ')}>
        {inner}
      </Link>
    )
  }

  return (
    <article className={[styles.card, styles[`card--${variant}`], className].filter(Boolean).join(' ')}>
      {inner}
    </article>
  )
}

export default Card
