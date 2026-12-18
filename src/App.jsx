import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

import { About, University, Vision, Initiatives } from './components/Leadership'
import { Gallery, Media } from './components/Gallery'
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
            <University />
            <Vision />
            <Initiatives />
            <Gallery />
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
