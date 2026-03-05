import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import CornerFrameAnimatedButton from '../../ui/corner-frame-animated-button-1'
import { NavItem } from '../../../types'
import styles from './Header.module.css'

const NAV_ITEMS: NavItem[] = [
  { label: 'Modalidades', to: '/modalidades/indoor' },
  { label: 'Países',      to: '/paises/geral' },
  { label: 'País Sede',   to: '/pais-sede/cidades' },
]

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled]     = useState(false)
  const location  = useLocation()
  const navigate  = useNavigate()

  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight - 72)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const transparent = isHome && !scrolled

  return (
    <header className={[styles.header, transparent ? styles['header--transparent'] : styles['header--solid']].join(' ')}>
      <div className={`container ${styles['header__inner']}`}>

        <Link to="/" className={styles['header__logo']} aria-label="Voltar à homepage">
          <img
            src="/logo-header.png"
            alt="Milão-Cortina 2026"
            className={styles['header__logo-img']}
          />
          <div className={styles['header__logo-text']}>
            <span className={styles['header__logo-title']}>Milão-Cortina</span>
            <span className={styles['header__logo-year']}>2026</span>
          </div>
        </Link>

        <nav className={styles['header__nav']} aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <CornerFrameAnimatedButton
              key={item.to}
              buttonText={item.label}
              onClick={() => navigate(item.to)}
            />
          ))}
        </nav>

        <button
          className={[styles['header__hamburger'], mobileOpen ? styles['header__hamburger--open'] : ''].filter(Boolean).join(' ')}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {mobileOpen && (
        <nav className={styles['header__mobile-nav']} aria-label="Navegação mobile">
          <ul className={styles['mobile-nav__list']}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={styles['mobile-nav__link']}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Header
