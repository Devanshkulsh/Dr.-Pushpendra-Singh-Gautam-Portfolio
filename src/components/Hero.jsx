import { HeroReveal } from '../animations/Reveal'
import { photos } from '../data/photos'
import { profile } from '../data/profile'
import { Action, Photo } from './UI'

export default function Hero() {
  return (
    <section id="home" tabIndex={-1} className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero__layout">
          <div className="hero__feature">
            <HeroReveal className="hero__copy">
              <p className="hero__role">{profile.role}</p>
              <h1 id="hero-title">Expanding access to <em>higher education</em></h1>
              <p className="hero__description">Supporting research and helping students across Bundelkhand develop practical skills.</p>
              <div className="hero__actions">
                <Action href="#vision" direction="right">Explore the vision</Action>
                <Action href="#contact" kind="outline" direction="right">Get in touch</Action>
              </div>
            </HeroReveal>
            <HeroReveal className="hero__visual" delay={0.08}>
              <Photo image={photos.heroPortrait} eager />
            </HeroReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
