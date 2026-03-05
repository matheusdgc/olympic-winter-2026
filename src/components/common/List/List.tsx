import { ReactNode } from 'react'
import { ListVariant } from '../../../types'
import styles from './List.module.css'

interface ListProps {
  items?: Array<string | ReactNode>
  ordered?: boolean
  variant?: ListVariant
  className?: string
}

function List({ items = [], ordered = false, variant = 'default', className = '' }: ListProps) {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag className={[styles.list, styles[`list--${ordered ? 'ordered' : 'unordered'}`], styles[`list--${variant}`], className].filter(Boolean).join(' ')}>
      {items.map((item, index) => (
        <li key={index} className={styles['list__item']}>
          {item}
        </li>
      ))}
    </Tag>
  )
}

export default List
