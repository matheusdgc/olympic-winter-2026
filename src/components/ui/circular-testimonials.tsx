import { useEffect, useRef, useState, useMemo, useCallback, CSSProperties } from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'
import { Testimonial } from '../../types'
import styles from './circular-testimonials.module.css'

interface Colors {
  name?: string
  designation?: string
  testimony?: string
  arrowBackground?: string
  arrowForeground?: string
  arrowHoverBackground?: string
}

interface FontSizes {
  name?: string
  designation?: string
  quote?: string
}

interface CircularTestimonialsProps {
  testimonials: Testimonial[]
  autoplay?: boolean
  colors?: Colors
  fontSizes?: FontSizes
}

function calculateGap(width: number): number {
  const minWidth = 1024, maxWidth = 1456, minGap = 60, maxGap = 86
  if (width <= minWidth) return minGap
  if (width >= maxWidth) return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth))
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth))
}

export const CircularTestimonials = ({
  testimonials,
  autoplay = true,
  colors = {},
  fontSizes = {},
}: CircularTestimonialsProps) => {
  const colorName        = colors.name            ?? '#000'
  const colorDesignation = colors.designation     ?? '#6b7280'
  const colorTestimony   = colors.testimony       ?? '#4b5563'
  const colorArrowBg     = colors.arrowBackground ?? '#141414'
  const colorArrowFg     = colors.arrowForeground ?? '#f1f1f7'
  const colorArrowHoverBg = colors.arrowHoverBackground ?? '#00a6fb'
  const fontSizeName        = fontSizes.name        ?? '1.5rem'
  const fontSizeDesignation = fontSizes.designation ?? '0.925rem'
  const fontSizeQuote       = fontSizes.quote       ?? '1.125rem'

  const [activeIndex, setActiveIndex]     = useState(0)
  const [containerWidth, setContainerWidth] = useState(1200)

  const imageContainerRef   = useRef<HTMLDivElement>(null)
  const autoplayIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const testimonialsLength = useMemo(() => testimonials.length, [testimonials])
  const activeTestimonial  = useMemo(() => testimonials[activeIndex], [activeIndex, testimonials])

  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth)
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (autoplay) {
      autoplayIntervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonialsLength)
      }, 5000)
    }
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current)
    }
  }, [autoplay, testimonialsLength])

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonialsLength)
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current)
  }, [testimonialsLength])

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonialsLength) % testimonialsLength)
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current)
  }, [testimonialsLength])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handlePrev, handleNext])

  function getImageStyle(index: number): CSSProperties {
    const gap       = calculateGap(containerWidth)
    const maxStickUp = gap * 0.8
    const isActive  = index === activeIndex
    const isLeft    = (activeIndex - 1 + testimonialsLength) % testimonialsLength === index
    const isRight   = (activeIndex + 1) % testimonialsLength === index
    if (isActive) return { zIndex: 3, opacity: 1, pointerEvents: 'auto', transform: 'translateX(0px) translateY(0px) scale(1) rotateY(0deg)', transition: 'all 0.8s cubic-bezier(.4,2,.3,1)' }
    if (isLeft)   return { zIndex: 2, opacity: 1, pointerEvents: 'auto', transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`, transition: 'all 0.8s cubic-bezier(.4,2,.3,1)' }
    if (isRight)  return { zIndex: 2, opacity: 1, pointerEvents: 'auto', transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`, transition: 'all 0.8s cubic-bezier(.4,2,.3,1)' }
    return { zIndex: 1, opacity: 0, pointerEvents: 'none', transition: 'all 0.8s cubic-bezier(.4,2,.3,1)' }
  }

  const quoteVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit:    { opacity: 0, y: -20 },
  }

  const arrowButtons = [
    { Icon: FaArrowLeft,  label: 'Cidade anterior', onClick: handlePrev },
    { Icon: FaArrowRight, label: 'Próxima cidade',  onClick: handleNext },
  ]

  return (
    <div className={styles['testimonial-container']}>
      <div className={styles['testimonial-grid']}>
        <div className={styles['image-container']} ref={imageContainerRef}>
          {testimonials.map((testimonial, index) => (
            <img
              key={testimonial.src}
              src={testimonial.src}
              alt={testimonial.name}
              className={styles['testimonial-image']}
              style={getImageStyle(index)}
            />
          ))}
        </div>
        <div className={styles['testimonial-content']}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              variants={quoteVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <h3 className={styles['testimonial-name']} style={{ color: colorName, fontSize: fontSizeName }}>
                {activeTestimonial.name}
              </h3>
              <p className={styles['testimonial-designation']} style={{ color: colorDesignation, fontSize: fontSizeDesignation }}>
                {activeTestimonial.designation}
              </p>
              <motion.p className={styles['testimonial-quote']} style={{ color: colorTestimony, fontSize: fontSizeQuote }}>
                {activeTestimonial.quote.split(' ').map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ filter: 'blur(10px)', opacity: 0, y: 5 }}
                    animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: 'easeInOut', delay: 0.025 * i }}
                    style={{ display: 'inline-block' }}
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          <div className={styles['arrow-buttons']}>
            {arrowButtons.map(({ Icon, label, onClick }) => (
              <motion.button
                key={label}
                type="button"
                aria-label={label}
                onClick={onClick}
                whileHover="hover"
                whileTap="tap"
                variants={{ tap: { scale: 0.97 } }}
                style={{
                  position: 'relative', padding: '0.55rem 0.9rem',
                  background: 'transparent', border: 0, cursor: 'pointer',
                  color: colorArrowBg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <motion.div
                  style={{
                    position: 'absolute', inset: 0, pointerEvents: 'none',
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
                    backgroundSize: '12px 12px', backgroundRepeat: 'no-repeat',
                  }}
                  initial={{ opacity: 0 }}
                  variants={{ hover: { opacity: 1, transition: { duration: 0.2 } } }}
                />
                <motion.div
                  style={{ position: 'absolute', inset: 0, background: `linear-gradient(to right, ${colorArrowBg}, ${colorArrowHoverBg})` }}
                  initial={{ opacity: 0 }}
                  variants={{ hover: { opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } } }}
                />
                <motion.span
                  style={{ position: 'relative', zIndex: 1, display: 'flex' }}
                  variants={{ hover: { color: colorArrowFg, transition: { duration: 0.3 } } }}
                >
                  <Icon size={18} />
                </motion.span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CircularTestimonials
