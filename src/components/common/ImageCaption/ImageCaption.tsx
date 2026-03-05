import { ImageAspect } from '../../../types'
import styles from './ImageCaption.module.css'

interface ImageCaptionProps {
  src: string
  alt: string
  caption?: string
  aspect?: ImageAspect
  rounded?: boolean
  className?: string
}

function ImageCaption({
  src,
  alt,
  caption,
  aspect = 'landscape',
  rounded = true,
  className = '',
}: ImageCaptionProps) {
  return (
    <figure className={[styles['image-caption'], rounded ? styles['image-caption--rounded'] : '', className].filter(Boolean).join(' ')}>
      <div className={`${styles['image-caption__wrapper']} ${styles[`image-caption__wrapper--${aspect}`]}`}>
        <img src={src} alt={alt} className={styles['image-caption__img']} loading="lazy" />
      </div>
      {caption && (
        <figcaption className={styles['image-caption__caption']}>{caption}</figcaption>
      )}
    </figure>
  )
}

export default ImageCaption
