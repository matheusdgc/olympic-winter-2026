import styles from './StatCard.module.css'

interface StatCardProps {
  value: string | number
  label: string
  icon?: string
  className?: string
}

function StatCard({ value, label, icon, className = '' }: StatCardProps) {
  return (
    <div className={[styles['stat-card'], className].filter(Boolean).join(' ')}>
      {icon && <span className={styles['stat-card__icon']} aria-hidden="true">{icon}</span>}
      <span className={styles['stat-card__value']}>{value}</span>
      <span className={styles['stat-card__label']}>{label}</span>
    </div>
  )
}

export default StatCard
