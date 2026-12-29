import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { displaySections, milestones, profile } from '../data/journey'
import './journey.css'

const chapters = Object.groupBy([
  ['1985', 'Early life', `Born on ${profile.personalDetails.dateOfBirth}, according to the biodata.`],
  ['Education', 'Academic background', 'Studied in Chhatarpur and pursued degrees in journalism, sociology, psychology, education and law, including a Ph.D. in Education.'],
  ...milestones,
], ([period]) => period)

const periods = ['1985', 'Education', 'Early Career',
  ...Object.keys(chapters).filter(period => /^\d{4}$/.test(period) && period !== '1985')]

const milestoneCards = periods.map(period => ({ id: period, title: period, entries: chapters[period] }))
const profileCards = displaySections.filter(({ id }) => id !== 'milestones')

const fieldLabels = {
  bedColleges: 'B.Ed. colleges',
  deledColleges: 'D.El.Ed. colleges',
  isbn: 'ISBN',
  issn: 'ISSN',
  hindiName: 'Name in Hindi',
  englishTitle: 'English title',
}

function ProfileData({ value }) {
  if (Array.isArray(value)) {
    const isTermList = value.every(item => Array.isArray(item))
    if (isTermList) {
      return (
        <dl className="journey__records">
          {value.map(([label, ...description], index) => (
            <div key={index}>
              <dt>{label}</dt>
              <dd>{description.filter(Boolean).join(' · ')}</dd>
            </div>
          ))}
        </dl>
      )
    }

    return (
      <ul className="journey__records">
        {value.map((item, index) => <li key={index}><ProfileData value={item} /></li>)}
      </ul>
    )
  }

  if (value && typeof value === 'object') {
    const headingKey = ['title', 'name', 'event', 'organization', 'organisation', 'issue']
      .find(key => typeof value[key] === 'string')
    return (
      <>
        {headingKey && <strong className="journey__record-title">{value[headingKey]}</strong>}
        <dl className="journey__fields">
          {Object.entries(value).filter(([key, field]) => key !== headingKey && field != null).map(([key, field]) => (
            <div key={key}>
              <dt>{fieldLabels[key] ?? key.replace(/([a-z])([A-Z])/g, '$1 $2')}</dt>
              <dd><ProfileData value={field} /></dd>
            </div>
          ))}
        </dl>
      </>
    )
  }

  return value
}

function JourneyRow({ id, label, cards, heading }) {
  const timeline = useRef(null)
  const reducedMotion = useReducedMotion()
  const [edges, setEdges] = useState({ start: true, end: false })

  useEffect(() => {
    const rail = timeline.current
    function updateEdges() {
      const start = rail.scrollLeft <= 1
      const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1
      setEdges(current => current.start === start && current.end === end ? current : { start, end })
    }

    const observer = new ResizeObserver(updateEdges)
    observer.observe(rail)
    rail.addEventListener('scroll', updateEdges, { passive: true })
    updateEdges()
    return () => {
      observer.disconnect()
      rail.removeEventListener('scroll', updateEdges)
    }
  }, [])

  useEffect(() => {
    if (reducedMotion) return

    const rail = timeline.current
    let timer

    function stop() {
      window.clearInterval(timer)
    }

    function start() {
      stop()
      timer = window.setInterval(() => {
        const { top, bottom } = rail.getBoundingClientRect()
        if (document.hidden || top >= window.innerHeight || bottom <= 0 ||
            rail.closest('.journey__row').matches(':hover, :focus-within')) return

        const [first, second] = rail.children
        const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2
        rail.scrollTo({
          left: atEnd ? 0 : rail.scrollLeft + second.offsetLeft - first.offsetLeft,
          behavior: 'smooth',
        })
      }, 4200)
    }

    const row = rail.closest('.journey__row')
    row.addEventListener('pointerdown', start)
    row.addEventListener('focusout', start)
    start()

    return () => {
      stop()
      row.removeEventListener('pointerdown', start)
      row.removeEventListener('focusout', start)
    }
  }, [reducedMotion])

  function move(direction) {
    const rail = timeline.current
    const cards = [...rail.children]
    const positions = cards.map(card => card.offsetLeft - cards[0].offsetLeft)
    const current = rail.scrollLeft
    const target = direction > 0
      ? positions.find(position => position > current + 2)
      : positions.findLast(position => position < current - 2)
    rail.scrollTo({ left: target ?? (direction > 0 ? rail.scrollWidth : 0), behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  return (
    <div className="journey__row">
        <header className={heading ? 'journey__header journey__header--intro' : 'journey__header'}>
          {heading}
          <div className="journey__controls">
            <button type="button" aria-label={`Previous ${label} card`} aria-controls={id}
              aria-disabled={edges.start} onClick={() => !edges.start && move(-1)}>
              <span aria-hidden="true">‹</span>
            </button>
            <button type="button" aria-label={`Next ${label} card`} aria-controls={id}
              aria-disabled={edges.end} onClick={() => !edges.end && move(1)}>
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </header>

        <ol className="journey__timeline" id={id} ref={timeline}
          aria-label={`${label} cards`} tabIndex={0}>
          {cards.map(({ id, title, entries, data }) => (
            <li className="journey__stop" key={id}>
              <m.article
                className="journey__card"
                initial={reducedMotion ? false : { opacity: 0, x: 16, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: reducedMotion ? 0 : 0.36, ease: 'easeOut' }}
              >
                <h3 id={`journey-card-${id}`}>{title}</h3>
                <div className="journey__card-content" role="region" aria-labelledby={`journey-card-${id}`} tabIndex={0}>
                  {entries ? entries.map(([, heading, description]) => (
                    <div key={heading}>
                      <h4>{heading}</h4>
                      <p>{description}</p>
                    </div>
                  )) : <ProfileData value={data} />}
                </div>
              </m.article>
            </li>
          ))}
        </ol>
    </div>
  )
}

export default function Journey() {
  return (
    <section className="journey section" id="journey" tabIndex={-1} aria-labelledby="journey-title">
      <div className="wrap">
        <JourneyRow id="journey-timeline" label="journey" cards={milestoneCards} heading={
          <div>
            <h2 className="section-tab" id="journey-title">The Journey</h2>
            <p>From his first newsroom to building universities and serving communities.</p>
          </div>
        } />
        <JourneyRow id="journey-profile" label="profile" cards={profileCards} />
      </div>
    </section>
  )
}
