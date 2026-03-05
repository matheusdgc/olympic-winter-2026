import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Layout, Hero, Section } from '../../components'
import { InfiniteSlider } from '../../components/ui/infinite-slider'
import { CircularTestimonials } from '../../components/ui/circular-testimonials'
import { Sport } from '../../types'
import { COUNTRY_FLAGS, INDOOR_SPORTS, OUTDOOR_SPORTS, HOST_CITIES } from './home.data'
import styles from './Home.module.css'

interface SportCellProps {
  sports: Sport[]
  categoryLabel: string
  initialIndex?: number
}

function SportCell({ sports, categoryLabel, initialIndex = 0 }: SportCellProps) {
  const [idx, setIdx] = useState(initialIndex % sports.length)

  useEffect(() => {
    const timer = setInterval(() => setIdx((i) => (i + 1) % sports.length), 5000)
    return () => clearInterval(timer)
  }, [sports.length])

  const sport = sports[idx]

  return (
    <Link to={sport.to} className={styles['modalities__cell']}>
      <AnimatePresence mode="sync">
        <motion.div
          key={idx}
          className={styles['modalities__cell-bg']}
          style={{ backgroundImage: `url(${sport.image})` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
        />
      </AnimatePresence>
      <div className={styles['modalities__cell-overlay']} />
      <div className={styles['modalities__cell-content']}>
        <p className={styles['modalities__cell-category']}>{categoryLabel}</p>
        <h3 className={styles['modalities__cell-title']}>{sport.name}</h3>
        <p className={styles['modalities__cell-cta']}>Descobrir <span aria-hidden="true">→</span></p>
      </div>
    </Link>
  )
}

function Home() {
  return (
    <Layout>
      <Hero
        eyebrow="Jogos Olímpicos de Inverno"
        title={<>Milão-Cortina<br /><span>2026</span></>}
        subtitle="A emoção do esporte de inverno nas montanhas da Itália. 91 países, 2.900 atletas e 116 eventos em 16 modalidades."
      />

      <Link to="/paises/geral" className={styles['home-flags']} aria-label="Ver países participantes">
        <InfiniteSlider gap={28} duration={100} durationOnHover={200}>
          {COUNTRY_FLAGS.map((country) => (
            <div key={country.code} className={styles['home-flags__item']}>
              <img
                src={`https://flagcdn.com/w80/${country.code}.png`}
                alt={country.name}
                title={country.name}
                className={styles['home-flags__img']}
                loading="lazy"
                width="44"
                height="44"
              />
            </div>
          ))}
        </InfiniteSlider>
      </Link>

      <div className={styles['home-modalities']} aria-label="Modalidades olímpicas">
        <SportCell sports={INDOOR_SPORTS}  categoryLabel="Indoor"  initialIndex={0} />
        <SportCell sports={INDOOR_SPORTS}  categoryLabel="Indoor"  initialIndex={2} />
        <SportCell sports={OUTDOOR_SPORTS} categoryLabel="Outdoor" initialIndex={0} />
        <SportCell sports={OUTDOOR_SPORTS} categoryLabel="Outdoor" initialIndex={2} />
      </div>

      <Section
        id="cidades"
        title="Pontos Turísticos"
        subtitle="De catedrais góticas a lagos alpinos, Milão e Cortina d'Ampezzo revelam um patrimônio cultural e natural de tirar o fôlego."
        variant="alt"
        centered
      >
        <div className={styles['home-cities__wrapper']}>
          <CircularTestimonials
            testimonials={HOST_CITIES}
            autoplay
            colors={{
              name: 'var(--color-dark)',
              designation: 'var(--color-primary)',
              testimony: 'var(--color-text-muted)',
              arrowBackground: 'var(--color-primary)',
              arrowForeground: '#ffffff',
              arrowHoverBackground: 'var(--color-gold)',
            }}
            fontSizes={{
              name: '1.75rem',
              designation: '0.875rem',
              quote: '1rem',
            }}
          />
        </div>
      </Section>
    </Layout>
  )
}

export default Home
