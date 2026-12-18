import { useRef, useState } from 'react'
import { Reveal } from '../animations/Reveal'
import { gallery, media } from '../data/photos'
import { university } from '../data/profile'
import { Action, Arrow, Label, Photo } from './UI'

export function Gallery() {
  const [index, setIndex] = useState(0)
  const lightbox = useRef(null)
  const image = gallery[index]

  function step(offset) {
    setIndex(current => (current + offset + gallery.length) % gallery.length)
  }

  function navigate(event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      step(event.key === 'ArrowRight' ? 1 : -1)
    }
  }

  return (
    <section id="gallery" tabIndex={-1} className="bg-surface">
      <div className="section wrap">
        <Reveal className="university__head">
          <div><Label>University & campus gallery</Label><h2>A closer look <em>at campus.</em></h2></div>
          <p>Explore the buildings, libraries and learning spaces of Shri Krishna University.</p>
        </Reveal>
        <div className="gallery">
          {gallery.map((item, position) => (
            <Reveal key={item.src} className="gallery__tile" image>
              <button type="button" onClick={() => { setIndex(position); lightbox.current.showModal() }} aria-label={`Enlarge ${item.title}`}>
                <Photo image={item} sizes="(max-width: 600px) 44vw, 45vw" />
                <span className="gallery__caption">{item.title}<span aria-hidden="true">+</span></span>
              </button>
            </Reveal>
          ))}
        </div>
        <dialog ref={lightbox} className="lightbox" aria-label="Campus photo gallery" onKeyDown={navigate}
          onClick={event => { if (event.target === event.currentTarget) lightbox.current.close() }}>
          <div className="lightbox__panel">
            <div className="lightbox__toolbar">
              <span aria-live="polite">{index + 1} / {gallery.length} · {image.title}</span>
              <button type="button" onClick={() => lightbox.current.close()} aria-label="Close gallery">×</button>
            </div>
            <img src={image.src} alt={image.alt} loading="lazy" />
            <div className="lightbox__toolbar lightbox__controls">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo"><Arrow direction="left" /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo"><Arrow /></button>
            </div>
          </div>
        </dialog>
      </div>
    </section>
  )
}

export function Media() {
  return (
    <section className="section wrap media" id="media" tabIndex={-1}>
      <Reveal className="university__head">
        <div><Label>Leadership moments & media</Label><h2>University life <em>in pictures.</em></h2></div>
        <p>Academic gatherings and campus events from the university’s official archive.</p>
      </Reveal>
      <div className="media__grid">
        {media.map(item => (
          <Reveal as="article" key={item.src} image>
            <a href={item.href}>
              <div className="media__photo"><Photo image={item} sizes="(max-width: 650px) 92vw, 40vw" /></div>
              <h3>{item.title}<Arrow direction="diagonal" /></h3>
            </a>
          </Reveal>
        ))}
      </div>
      <div className="media__links">
        <Action href={`${university}/event-gallery`} kind="link">University event archive</Action>
        <Action href={`${university}/video-gallery`} kind="link">University videos</Action>
      </div>
    </section>
  )
}
