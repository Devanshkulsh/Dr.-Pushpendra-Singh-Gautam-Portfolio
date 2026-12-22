import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { photos } from '../data/photos'
import { Arrow, Label, Photo } from './UI'
import './public-service.css'

// Figures and campaign history from Dr. Gautam’s परिचय-पत्र, pages 2–3.
const highlights = [
  [4000, 'students found work with industrial, automotive and other employers'],
  [40000, 'saplings planted on campuses and in an adopted village'],
  [5000, 'national flags distributed free during Har Ghar Tiranga'],
]

const projects = [
  ['Student awards and dialogue', [
    'Students who scored at least 60% in the 2023 high school and intermediate board exams received shields and certificates. The awards also included a ₹20,000 voucher towards an electric scooter.',
    'Thousands of young people joined Dr. Mohan Yadav and V. D. Sharma for a discussion on the National Education Policy and youth policy. A separate student dialogue with Dr. Virendra Kumar Khatik covered substance abuse prevention, employment and start-ups.',
  ]],
  ['Health and relief', [
    'The university hosted free health checks and a blood donation camp. Dr. Gautam donated blood alongside students, faculty and staff.',
    'During the COVID-19 pandemic, he arranged supplies of groceries, vegetables and prepared meals for local families.',
  ]],
  ['Civic events and recognition', [
    'A former chief minister honoured Dr. Gautam at an event held by the Loktantra Senani Sangh at the Chief Minister’s residence to commemorate the Emergency.',
    'Dr. Gautam also welcomed former Madhya Pradesh Chief Minister Shivraj Singh Chouhan to Nowgong.',
  ]],
  ['Bundeli culture and community life', [
    'Dr. Gautam gave performers a stage for Mauniya, a traditional folk dance of Bundelkhand. He honoured educators and members of the Brahmin community on Guru Purnima and recognised women’s contributions at community events.',
    'In Silver City, Nowgong, he joined the ground-breaking ceremony for a temple dedicated to Sant Ravidas. He also donated an acre of land for a cow shelter and organised a gathering to make clay Shivlings and share a community meal.',
    'For Har Ghar Tiranga, participants formed a human chain in the shape of India to encourage others to take part.',
  ]],
]

const campaigns = [
  ['2008–2022', 'Municipal elections in Chhatarpur', 'Took part in Bharatiya Janata Party (BJP) outreach during municipal elections in Chhatarpur.'],
  ['2014', 'Digital outreach in Hamirpur', 'Supported the BJP’s Lok Sabha campaign in Hamirpur, Uttar Pradesh, through digital outreach and social media.'],
  ['2018', 'Assembly elections in Jatara and Chhatarpur', 'Managed Harishankar Khatik’s Assembly campaign in Jatara and supported the BJP campaign in Chhatarpur.'],
  ['2020', 'By-election in Surkhi', 'Managed Govind Singh Rajput’s by-election campaign in Surkhi, Sagar district, and joined voter outreach in Bada Malhera.'],
  ['2022', 'Assembly campaign in Mahoba', 'Managed Rakesh Goswami’s campaign in Mahoba during the Uttar Pradesh Assembly elections.'],
]

const numbers = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

function Counter({ value }) {
  const number = useRef(null)
  const visible = useInView(number, { amount: 0.5 })
  const reduced = useReducedMotion()

  useEffect(() => {
    const node = number.current
    if (reduced || !visible) {
      node.textContent = numbers.format(value)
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
      <span className="sr-only">{numbers.format(value)}+</span>
      <span aria-hidden="true"><span ref={number}>{numbers.format(value)}</span><sup>+</sup></span>
    </dd>
  )
}

function CommunityInitiatives() {
  const [open, setOpen] = useState(0)

  function toggle(index, button) {
    if (open === index) {
      setOpen(null)
      return
    }
    setOpen(index)
    // Collapsing a longer panel above can move the new heading behind the navbar.
    requestAnimationFrame(() => button.scrollIntoView({ block: 'nearest', behavior: 'instant' }))
  }

  return (
    <div className="community">
      <h3>Community initiatives</h3>
      <div>
        {projects.map(([title, paragraphs], i) => {
          const expanded = open === i
          const id = 'project-' + i
          return (
            <div key={title} className="community-row">
              <h4>
                <button aria-controls={id} aria-expanded={expanded}
                  onClick={event => toggle(i, event.currentTarget)}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  {title}
                  <i aria-hidden="true" />
                </button>
              </h4>
              <div id={id} className="community-panel" hidden={!expanded}>
                {paragraphs.map(text => <p key={text}>{text}</p>)}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function PoliticalWork() {
  const [index, setIndex] = useState(0)
  const [year, title, description] = campaigns[index]
  const start = useRef(null)

  function move(step) {
    setIndex(i => (i + step + campaigns.length) % campaigns.length)
  }

  function swipe(event) {
    if (!start.current) return
    const dx = event.changedTouches[0].clientX - start.current.clientX
    const dy = event.changedTouches[0].clientY - start.current.clientY
    start.current = null
    if (Math.abs(dx) > Math.max(48, Math.abs(dy))) move(dx < 0 ? 1 : -1)
  }

  return (
    <section className="political" aria-labelledby="political-title">
      <div className="political-heading">
        <h3 id="political-title">Political work</h3>
        <button aria-label="Previous milestone" onClick={() => move(-1)}><Arrow direction="left" /></button>
        <button aria-label="Next milestone" onClick={() => move(1)}><Arrow /></button>
      </div>
      <div className="political-years" role="group" aria-label="Campaign years">
        {campaigns.map(([date], i) => (
          <button key={date} onClick={() => setIndex(i)} aria-current={index === i || undefined}>
            {date}
          </button>
        ))}
      </div>
      <div className="milestone"
        onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0] : null }}
        onTouchEnd={swipe}>
        <div className="milestone-photo"><Photo image={photos.portrait} /></div>
        <div aria-live="polite" aria-atomic="true">
          <div key={year} className="milestone-copy">
            <span>{year}</span>
            <h4>{title}</h4>
            <p>{description}</p>
          </div>
        </div>
      </div>
      <p className="political-note">
        Dr. Gautam reports helping more than 1,000 young people join the BJP
        and connecting 10,000 intellectuals with the party through seminars
        across Madhya Pradesh.
      </p>
    </section>
  )
}

export default function PublicService() {
  return (
    <section id="service" tabIndex={-1} aria-labelledby="service-title" className="service">
      <div className="service-overview">
        <div className="wrap">
          <Label>Public service</Label>
          <h2 id="service-title">Beyond the <em>campus.</em></h2>
          <dl className="service-stats">
            {highlights.map(([value, description]) => (
              <div key={value}>
                <dt>{description}</dt>
                <Counter value={value} />
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="wrap">
        <CommunityInitiatives />
        <PoliticalWork />
      </div>
    </section>
  )
}
