import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FooterColumn } from '../../../types'
import styles from './Footer.module.css'

interface Snowflake {
  id: number
  tx: number
  ty: number
  rot: number
  size: number
  duration: number
  delay: number
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Jogos Olímpicos',
    links: [
      { label: 'Milão-Cortina 2026',  to: '/' },
      { label: 'Modalidades Indoor',  to: '/modalidades/indoor' },
      { label: 'Modalidades Outdoor', to: '/modalidades/outdoor' },
    ],
  },
  {
    title: 'Países',
    links: [
      { label: 'Países Participantes', to: '/paises/geral' },
      { label: 'Atletas em Destaque',  to: '/paises/atletas' },
    ],
  },
  {
    title: 'País Sede',
    links: [
      { label: 'Cidades Sede',      to: '/pais-sede/cidades' },
      { label: 'Pontos Turísticos', to: '/pais-sede/turistico' },
    ],
  },
  {
    title: 'Acesso',
    links: [
      { label: 'Área Exclusiva', to: '/cadastro' },
    ],
  },
]

function Footer() {
  const [flakes, setFlakes] = useState<Snowflake[]>([])
  const nextId = useRef(0)

  function spawnFlakes() {
    const batch = Array.from({ length: 10 }, () => {
      const angle    = Math.random() * Math.PI * 2
      const distance = 55 + Math.random() * 48
      return {
        id:       nextId.current++,
        tx:       Math.cos(angle) * distance,
        ty:       Math.sin(angle) * distance,
        rot:      (Math.random() - 0.5) * 240,
        size:     10 + Math.random() * 7,
        duration: 1.0 + Math.random() * 0.8,
        delay:    Math.random() * 0.4,
      }
    })
    setFlakes(prev => [...prev, ...batch])
    setTimeout(() => {
      setFlakes(prev => prev.filter(f => !batch.find(b => b.id === f.id)))
    }, 2800)
  }

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles['footer__inner']}`}>

        <Link to="/" className={styles['footer__brand']} aria-label="Voltar à homepage">
          <div className={styles['footer__logo-wrapper']} onMouseEnter={spawnFlakes}>
            {flakes.map(f => (
              <span
                key={f.id}
                className={styles.snowflake}
                style={{
                  fontSize: `${f.size}px`,
                  animationDuration: `${f.duration}s`,
                  animationDelay: `${f.delay}s`,
                  '--tx':  `${f.tx}px`,
                  '--ty':  `${f.ty}px`,
                  '--rot': `${f.rot}deg`,
                } as React.CSSProperties}
                aria-hidden="true"
              >❄</span>
            ))}
            <img
              src="/white-logo.png"
              alt="Milão-Cortina 2026"
              className={styles['footer__logo-img']}
            />
          </div>
        </Link>

        <nav className={styles['footer__nav']} aria-label="Links do rodapé">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className={styles['footer__col']}>
              <p className={styles['footer__col-title']}>{col.title}</p>
              <ul className={styles['footer__col-list']}>
                {col.links.map((link) => (
                  <li key={link.to + link.label}>
                    <Link to={link.to} className={styles['footer__col-link']}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className={styles['footer__bottom']}>
        <div className={`container ${styles['footer__bottom-inner']}`}>
          <p className={styles['footer__copy']}>
            © 2026 Trabalho de PW3 - Professor: Danilo Camargo - Alunos: Matheus, Ricardo e Daniel
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
