import { useReducedMotion } from 'motion/react'
import { article as MotionArticle, div as MotionDiv, figure as MotionFigure } from 'motion/react-m'

const ease = [0.22, 1, 0.36, 1]
const rise = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }
const mask = {
  hidden: { clipPath: 'inset(0 0 13% 0)', opacity: 0 },
  visible: { clipPath: 'inset(-5% -6% -6% -6%)', opacity: 1 },
}
const elements = { article: MotionArticle, div: MotionDiv, figure: MotionFigure }

export function Reveal({ as = 'div', children, className, image = false }) {
  const reduced = useReducedMotion()
  const Element = elements[as]
  return (
    <Element className={className} variants={image ? undefined : rise}
      initial={reduced || image ? false : 'hidden'} whileInView={image ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.85, ease }}>
      {children}
    </Element>
  )
}

export function HeroReveal({ children, className, delay = 0, image = false }) {
  const reduced = useReducedMotion()
  return (
    <MotionDiv className={className} variants={image ? mask : rise}
      initial={reduced ? false : 'hidden'} animate="visible"
      transition={{ duration: 1, ease, delay: reduced ? 0 : delay }}>
      {children}
    </MotionDiv>
  )
}
