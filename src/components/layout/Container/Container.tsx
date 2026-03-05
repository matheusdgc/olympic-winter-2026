import { ReactNode } from 'react'
import { ContainerSize } from '../../../types'


interface ContainerProps {
  children: ReactNode
  size?: ContainerSize
  className?: string
}

function Container({ children, size = 'default', className = '' }: ContainerProps) {
  const sizeClass = size !== 'default' ? `container--${size}` : ''
  return (
    <div className={['container', sizeClass, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  )
}

export default Container
