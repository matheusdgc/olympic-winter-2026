import styles from './OlympicRings.module.css'

type RingSize = 'sm' | 'md' | 'lg'

interface OlympicRingsProps {
  size?: RingSize
  className?: string
}

function OlympicRings({ size = 'md', className = '' }: OlympicRingsProps) {
  return (
    <svg
      className={[styles['olympic-rings'], styles[`olympic-rings--${size}`], className].filter(Boolean).join(' ')}
      viewBox="0 0 209 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Anéis Olímpicos"
      role="img"
    >
      <circle cx="25"  cy="50" r="22" fill="none" stroke="#0085C7" strokeWidth="6" />
      <circle cx="75"  cy="50" r="22" fill="none" stroke="#231F20" strokeWidth="6" />
      <circle cx="125" cy="50" r="22" fill="none" stroke="#DF0024" strokeWidth="6" />
      <circle cx="175" cy="50" r="22" fill="none" stroke="#F4C300" strokeWidth="6" />
      <circle cx="225" cy="50" r="22" fill="none" stroke="#009F6B" strokeWidth="6" />
    </svg>
  )
}

export default OlympicRings
