import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import Navbar from './components/FloatingNavbar'
import Hero from './components/HeroSlider'
import './components/landing.css'
import { About, University } from './components/Leadership'
import Journey from './components/Journey'
import Impact from './components/Impact'
import PublicService from './components/PublicService'
import { Gallery } from './components/Gallery'
import { ChairmanMessage, Contact, Footer } from './components/Closing'
import { themeVariables } from './theme/theme'

export default function App() {
  const galleryPage = /\/gallery(?:\/index\.html|\/)?$/.test(window.location.pathname)
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <div className="site bg-background text-foreground" style={themeVariables}>
          <a className="skip" href="#main">Skip to content</a>
          <Navbar galleryPage={galleryPage} />
          <main id="main" tabIndex={-1}>
            {galleryPage ? <Gallery full /> : <>
            <Hero />
            <About />
            <Journey />
            <Impact />
            <University />
            <PublicService />
            <Gallery />
            <ChairmanMessage />
            <Contact />
            </>}
          </main>
          <Footer />
        </div>
      </LazyMotion>
    </MotionConfig>
  )
}
