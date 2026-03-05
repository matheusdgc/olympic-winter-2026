import { ReactNode } from 'react'
import { GLSLHills } from '../../ui/glsl-hills'
import styles from './Hero.module.css'

interface HeroProps {
  title: ReactNode
  subtitle?: string
  eyebrow?: string
}

function Hero({ title, subtitle, eyebrow }: HeroProps) {
  return (
    <section className={styles.hero} aria-label="Seção principal">
      <div className={styles['hero__glsl']} aria-hidden="true">
        <GLSLHills
          width="100%"
          height="100%"
          speed={0.28}
          cameraZ={115}
          planeSize={256}
          color={[0.52, 0.78, 1.0]}
          opacity={1.4}
        />
      </div>

      <div className={styles['hero__overlay']} />

      <div className={`${styles['hero__content']} container`}>
        <img
          src="/olimpiada-logo.png"
          alt="Logo oficial Milão-Cortina 2026"
          className={styles['hero__logo']}
        />
        {eyebrow && <p className={styles['hero__eyebrow']}>{eyebrow}</p>}
        <h1 className={styles['hero__title']}>{title}</h1>
        {subtitle && <p className={styles['hero__subtitle']}>{subtitle}</p>}
      </div>
    </section>
  )
}

export default Hero
