import { useRef, useState } from 'react'
import { Reveal } from '../animations/Reveal'
import { gallery, media } from '../data/photos'
import { Arrow, Label, Photo } from './UI'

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
    <section className="media" id="media" tabIndex={-1} aria-labelledby="media-title">
      <div className="wrap">
        <Reveal className="media__intro">
          <Label>Leadership moments &amp; media</Label>
          <h2 id="media-title">University life <em>in pictures.</em></h2>
          <p>Academic gatherings and campus events from the university’s official archive.</p>
        </Reveal>
        <div className="media__grid">
          {media.map(item => (
            <a href={item.href} key={item.src} className="media__album">
              <Photo image={item} />
              <h3>{item.title}</h3>
              <span aria-hidden="true"><Arrow direction="diagonal" /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
