import { useScroll, useTransform, useReducedMotion } from 'motion/react'
import { figure as MotionFigure } from 'motion/react-m'
import { useRef } from 'react'
import { HeroReveal } from '../animations/Reveal'
import { photos } from '../data/photos'
import { profile } from '../data/profile'
import { Action, Photo } from './UI'

export default function Hero() {
  const hero = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 32])

  function tilt(event) {
    if (event.pointerType !== 'mouse' || reduce) return
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 5}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 6}deg`)
  }

  function resetTilt(event) {
    event.currentTarget.style.removeProperty('--tilt-x')
    event.currentTarget.style.removeProperty('--tilt-y')
  }

  return (
    <section ref={hero} id="home" tabIndex={-1} className="hero">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <HeroReveal>
            <h1>Where vision<br />meets <em>education.</em></h1>
          </HeroReveal>
          <HeroReveal delay={0.08}>
            <p className="hero__description">Advancing education, encouraging innovation, and creating opportunities that empower individuals and transform communities.</p>
          </HeroReveal>
          <HeroReveal className="hero__actions" delay={0.16}>
            <Action href="#vision">Explore my vision</Action>
            <Action href="#contact" kind="link" direction="right">Get in touch</Action>
          </HeroReveal>
        </div>
        <HeroReveal className="hero__visual" image delay={0.08}>
          <div className="portrait-stage" onPointerMove={tilt} onPointerLeave={resetTilt}>
            <MotionFigure className="portrait" style={{ y: reduce ? 0 : y }}>
              <span className="portrait__frame" aria-hidden="true" />
              <div className="portrait__image"><Photo image={photos.portrait} eager /></div>
              <figcaption className="portrait__caption">
                <strong>{profile.name}</strong>
                <span>{profile.role}</span>
              </figcaption>
            </MotionFigure>
            <span className="portrait__side" aria-hidden="true">CHHATARPUR, MADHYA PRADESH</span>
          </div>
        </HeroReveal>
      </div>
      <div className="wrap"><div className="hero__foot">
        <span>Shri Krishna University <i /> Bundelkhand, India</span>
      </div></div>
    </section>
  )
}
