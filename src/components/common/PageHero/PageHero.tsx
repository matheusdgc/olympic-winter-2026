import Container from '../../layout/Container/Container'
import Badge from '../Badge/Badge'
import { BadgeVariant } from '../../../types'
import styles from './PageHero.module.css'

interface PageHeroProps {
  title: string
  subtitle?: string
  badge?: string
  badgeVariant?: BadgeVariant
  backgroundImage?: string
}

function PageHero({ title, subtitle, badge, badgeVariant = 'gold', backgroundImage }: PageHeroProps) {
  const style = backgroundImage
    ? { backgroundImage: `url(${backgroundImage})` }
    : {}

  return (
    <section className={styles['page-hero']} style={style} aria-label={`Cabeçalho: ${title}`}>
      <div className={styles['page-hero__overlay']} />
      <Container>
        <div className={styles['page-hero__content']}>
          {badge && <Badge variant={badgeVariant} className={styles['page-hero__badge']}>{badge}</Badge>}
          <h1 className={styles['page-hero__title']}>{title}</h1>
          {subtitle && <p className={styles['page-hero__subtitle']}>{subtitle}</p>}
        </div>
      </Container>
    </section>
  )
}

export default PageHero
