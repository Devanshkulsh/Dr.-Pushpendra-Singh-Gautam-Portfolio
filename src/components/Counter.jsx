import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

const numbers = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

export default function Counter({ value, showPlus = false }) {
  const number = useRef(null)
  const visible = useInView(number, { amount: 0.5 })
  const reduced = useReducedMotion()

  useEffect(() => {
    const node = number.current
    if (reduced || !visible) {
      node.textContent = reduced ? numbers.format(value) : '0'
      return
    }
    const animation = animate(0, value, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate: current => { node.textContent = numbers.format(current) },
    })
    return () => animation.stop()
  }, [visible, reduced, value])

  return (
    <dd>
      <span className="sr-only">{numbers.format(value)}{showPlus && '+'}</span>
      <span aria-hidden="true"><span ref={number}>{numbers.format(value)}</span>{showPlus && <sup>+</sup>}</span>
    </dd>
  )
}
