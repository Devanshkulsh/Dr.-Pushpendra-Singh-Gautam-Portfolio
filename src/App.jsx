import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import Navbar from './components/FloatingNavbar'
import Hero from './components/HeroSlider'
import './components/landing.css'
import { About, University } from './components/Leadership'
import Journey from './components/Journey'
import Impact from './components/Impact'
import PublicService from './components/PublicService'
import { Media } from './components/Gallery'
import { ChairmanMessage, Contact, Footer } from './components/Closing'
import { themeVariables } from './theme/theme'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <div className="site bg-background text-foreground" style={themeVariables}>
          <a className="skip" href="#main">Skip to content</a>
          <Navbar />
          <main id="main" tabIndex={-1}>
            <Hero />
            <About />
            <Journey />
            <Impact />
            <University />
            <PublicService />
            <Media />
            <ChairmanMessage />
            <Contact />
          </main>
          <Footer />
        </div>
      </LazyMotion>
    </MotionConfig>
  )
}
