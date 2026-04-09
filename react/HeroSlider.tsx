import * as React from 'react'
const { useEffect, useRef, useState, useCallback } = React
import styles from './HeroSlider.module.css'

interface Slide {
  id: string
  title: string
  image: string
  imageMobile?: string
}

interface ArrowProps {
  direction: 'left' | 'right'
  onClick: () => void
  disabled?: boolean
}

const Arrow = ({ direction, onClick, disabled }: ArrowProps) => (
  <button
    className={`${styles.arrow} ${styles[direction]} ${disabled ? styles.arrowDisabled : ''}`}
    onClick={onClick}
    aria-label={direction === 'left' ? 'Slide anterior' : 'Siguiente slide'}
    disabled={disabled}
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></svg>
  </button>
)

// Datos de los slides — editar aquí para cambiar contenido
const slides: Slide[] = [
  {
    id: 'slide-1',
    title: 'BOOTS',
    image: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/dc343ea5-e09f-4e48-9fed-b93b3ae5cdfa___20fe5827f41ded3faf525f7ed3344541.jpg',
    imageMobile: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/0547e1f0-ce2d-4779-8ce3-db3908aa4f85___e3089b6d0a01ff68147f69e6be640f3b.png'
  },
  {
    id: 'slide-2',
    title: 'GOATS',
    image: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/81b3cf89-b314-4904-9b0c-faee3a4b7a09___7d2458d7478882994f8610e115650a4a.png',
    imageMobile: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/86ddef86-3fa6-4d3c-8720-518f6f3b2d1f___a142949b8bbb345abfafe0228d363bf1.png'
  },  
  {
    id: 'slide-3',
    title: 'JEANS',
    image: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/06d9fdf9-a8e6-48ab-b2de-afa27b90eb85___92883cc48f353fa0852744866b4d35af.png',
    imageMobile: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/7947e320-2786-498b-af5b-601148303c2f___533c5849c8ebae8db1e69ab05c201b5c.png'
  },
]

const HeroSlider = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const isScrolling = useRef(false)

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return
    const { scrollLeft, clientWidth } = containerRef.current
    const idx = Math.round(scrollLeft / clientWidth)
    setCurrent(idx)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const goTo = useCallback((idx: number) => {
    if (isScrolling.current) return
    isScrolling.current = true
    const el = containerRef.current
    if (!el) return
    el.scrollTo({ left: idx * el.clientWidth, behavior: 'smooth' })
    setTimeout(() => { isScrolling.current = false }, 600)
  }, [])

  // Usar ref para evitar re-registro en cada render
  const currentRef = useRef(current)
  currentRef.current = current

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && currentRef.current < slides.length - 1) goTo(currentRef.current + 1)
      if (e.key === 'ArrowLeft' && currentRef.current > 0) goTo(currentRef.current - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goTo])

  return (
    <section className={styles.root} aria-label="Hero slider">
      <div className={styles.container} ref={containerRef}>
        {slides.map((slide, i) => (
          <div key={slide.id} className={styles.slide}>
            <img
              src={slide.image}
              className={styles.bg}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
            <div className={styles.gradient} />
            <div className={styles.accentBlock} />
            <div className={styles.counter}>
              <span className={styles.counterCurrent}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={styles.counterTotal}>
                / {String(slides.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        ))}
      </div>

      <nav className={styles.dots} aria-label="Navegación de slides">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Ir al slide ${i + 1}`}
            aria-current={i === current}
          />
        ))}
      </nav>

      <div className={styles.arrows} >
        {slides.map((slide, i) => (
          <a
            key={slide.id}
            className={`${styles.arrow} ${i === current ? styles.arrowActive : ''}`}
            onClick={(e) => { e.preventDefault(); goTo(i) }}
            href="#"
            aria-label={`Ir al slide ${i + 1}`}
          >
            {slide.title}
          </a>
        ))}
      </div> 
    </section>
  )
}

HeroSlider.schema = {
  title: 'Hero Slider',
  description: 'Slider vertical de pantalla completa',
  type: 'object',
  properties: {},
}

export default HeroSlider
