import { CSSProperties } from 'react'
import { motion } from 'framer-motion'

interface CornerFrameAnimatedButtonProps {
  buttonText?: string
  onClick?: () => void
  color?: string
  gradient?: string
  style?: CSSProperties
  [key: string]: unknown
}

const cornerFrameStyle: CSSProperties = {
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  backgroundImage: `
    linear-gradient(to right,  currentColor 1.5px, transparent 1.5px),
    linear-gradient(to right,  currentColor 1.5px, transparent 1.5px),
    linear-gradient(to left,   currentColor 1.5px, transparent 1.5px),
    linear-gradient(to left,   currentColor 1.5px, transparent 1.5px),
    linear-gradient(to bottom, currentColor 1.5px, transparent 1.5px),
    linear-gradient(to bottom, currentColor 1.5px, transparent 1.5px),
    linear-gradient(to top,    currentColor 1.5px, transparent 1.5px),
    linear-gradient(to top,    currentColor 1.5px, transparent 1.5px)
  `,
  backgroundPosition: '0 0, 0 100%, 100% 0, 100% 100%, 0 0, 100% 0, 0 100%, 100% 100%',
  backgroundSize: '15px 15px',
  backgroundRepeat: 'no-repeat',
}

const CornerFrameAnimatedButton = ({
  buttonText = 'Hover Button',
  onClick,
  color = 'var(--color-dark)',
  gradient = 'linear-gradient(to right, var(--color-primary), #1341c4)',
  style,
  ...props
}: CornerFrameAnimatedButtonProps) => {
  return (
    <motion.button
      type="button"
      style={{
        position: 'relative',
        padding: '0.45rem 1.25rem',
        background: 'transparent',
        border: 0,
        fontWeight: 'var(--font-weight-semibold)' as CSSProperties['fontWeight'],
        fontSize: 'var(--font-size-sm)',
        fontFamily: 'var(--font-primary)',
        color,
        cursor: 'pointer',
        letterSpacing: '0.02em',
        ...style,
      }}
      onClick={onClick}
      whileHover="hover"
      whileTap="tap"
      variants={{ tap: { scale: 0.98 } }}
      {...props}
    >
      <motion.div
        style={cornerFrameStyle}
        initial={{ opacity: 0 }}
        variants={{ hover: { opacity: 1, transition: { duration: 0.2 } } }}
      />
      <motion.div
        style={{ position: 'absolute', inset: 0, background: gradient }}
        initial={{ opacity: 0 }}
        variants={{ hover: { opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } } }}
      />
      <motion.span
        style={{ position: 'relative', zIndex: 1 }}
        variants={{ hover: { color: '#ffffff', transition: { duration: 0.3 } } }}
      >
        {buttonText}
      </motion.span>
    </motion.button>
  )
}

export default CornerFrameAnimatedButton
