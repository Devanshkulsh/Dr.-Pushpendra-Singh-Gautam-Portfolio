import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'

const slides = [
  {
    title: 'Education',
    image: 'chairman-0.webp',
    heading: 'Shri Krishna University',
    text: 'Expanding access to higher education for students across Bundelkhand, from the university’s home in Chhatarpur, Madhya Pradesh.',
  },
  {
    title: 'Research',
    image: 'chairman-1.webp',
    heading: 'Learning beyond the classroom',
    text: 'Connecting university research with the needs of local communities in agriculture, health and technology.',
  },
]

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const touch = useRef(null)
  const slide = slides[index]

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => setIndex(i => (i + 1) % slides.length), 8000)
    return () => clearInterval(timer)
  }, [paused])

  function select(i) {
    setIndex(i)
    setPaused(true)
  }

  function swipe(event) {
    if (!touch.current) return
    const { clientX, clientY } = event.changedTouches[0]
    const dx = clientX - touch.current.clientX
    const dy = clientY - touch.current.clientY
    touch.current = null
    if (Math.abs(dx) > Math.max(48, Math.abs(dy))) {
      select((index + (dx < 0 ? 1 : -1) + slides.length) % slides.length)
    }
  }

  return (
    <section id="home" className="showcase" tabIndex={-1} aria-labelledby="hero-title"
      aria-roledescription="carousel"
      onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null }}
      onTouchEnd={swipe}>
      <div className="showcase-art">
        {slides.map(({ image }, i) => (
          <img key={image} src={`${import.meta.env.BASE_URL}images/${image}`} alt=""
            fetchPriority={i ? 'low' : 'high'} className={index === i ? 'visible-slide' : ''} />
        ))}
      </div>
      <div className="showcase-copy" aria-live={paused ? 'polite' : 'off'}>
        <p className="showcase-title" key={slide.title}>{slide.title}</p>
        <p className="showcase-role">Hon’ble Chairman</p>
        <h1 id="hero-title">{profile.name}</h1>
        <div className="showcase-details">
          {slides.map(({ heading, text }, i) => (
            <div key={heading} aria-hidden={i !== index}>
              <p>{heading}</p>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="showcase-controls">
        {slides.map(({ title }, i) => (
          <button key={title} type="button" aria-label={`Show ${title}`}
            aria-current={i === index || undefined} onClick={() => select(i)} />
        ))}
      </div>
    </section>
  )
}
