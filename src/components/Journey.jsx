import { useEffect, useRef, useState } from 'react'
import { contributions, education, milestones } from '../data/journey'
import { photos } from '../data/photos'
import { Photo } from './UI'
import './journey.css'

const entries = [
  ['Education', 'Academic background', education, photos.about],
  ...milestones.map(entry => entry[0] === '2016–2018' ? [...entry, photos.campus] : entry),
  ['Contributions', 'Research, leadership and service', contributions],
]

export default function Journey() {
  const [selected, setSelected] = useState(0)
  const timeline = useRef(null)
  const [period, title, content, photo] = entries[selected]

  useEffect(() => {
    const timer = window.setTimeout(() => select((selected + 1) % entries.length), 5000)
    return () => window.clearTimeout(timer)
  }, [selected])

  function select(index) {
    setSelected(index)
    const rail = timeline.current
    const button = rail.children[index]
    const left = button.offsetLeft - (rail.clientWidth - button.offsetWidth) / 2
    rail.scrollTo({
      left,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return (
    <section className="journey section" id="journey" tabIndex={-1} aria-labelledby="journey-title">
      <div className="wrap">
        <header className="journey__header">
          <h2 className="section-tab" id="journey-title">Journey</h2>
          <div className="journey__controls">
            <button type="button" aria-label="Previous milestone" aria-controls="journey-panel"
              aria-disabled={selected === 0}
              onClick={() => selected > 0 && select(selected - 1)}>
              <span aria-hidden="true">‹</span>
            </button>
            <button type="button" aria-label="Next milestone" aria-controls="journey-panel"
              aria-disabled={selected === entries.length - 1}
              onClick={() => selected < entries.length - 1 && select(selected + 1)}>
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </header>

        <div className="journey__timeline" ref={timeline} role="group" aria-label="Journey milestones">
          {entries.map(([label, heading], index) => (
            <button type="button" key={heading} aria-label={`${label}, ${heading}`}
              aria-pressed={index === selected} aria-controls="journey-panel" onClick={() => select(index)}>
              {label}
            </button>
          ))}
        </div>

        <article className="journey__panel" id="journey-panel" aria-labelledby="journey-milestone">
          <div className="journey__visual" aria-hidden="true">
            {photo ? <Photo image={photo} sizes="(max-width: 680px) 90vw, 35vw" /> : <span>{period}</span>}
          </div>
          <div className="journey__copy" aria-live="polite" aria-atomic="true">
            <span className="journey__period">{period}</span>
            <h3 id="journey-milestone">{title}</h3>
            {typeof content === 'string' ? <p>{content}</p> : (
              <dl>
                {content.map(([term, description]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    {description && <dd>{description}</dd>}
                  </div>
                ))}
              </dl>
            )}
          </div>
        </article>
      </div>
    </section>
  )
}
