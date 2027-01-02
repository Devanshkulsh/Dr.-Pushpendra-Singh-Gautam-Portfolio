import { useRef, useState } from 'react'
import { Reveal } from '../animations/Reveal'
import { media } from '../data/photos'
import { Action, Arrow, Label, Photo } from './UI'
import './gallery.css'

const portraits = [
  [1, 2768, 1848, 'Dr. Gautam in a dark coat on campus'],
  [3, 1848, 2768, 'Dr. Gautam gesturing beside flowering shrubs'],
  [2, 1848, 2768, 'Dr. Gautam standing on the university lawn'],
  [5, 7008, 4672, 'Dr. Gautam seated at his desk with a globe and awards'],
  [4, 1848, 2768, 'Dr. Gautam in a rust-coloured blazer outside the university'],
  [6, 7008, 4672, 'Portrait of Dr. Gautam in a navy jacket at his desk'],
].map(([id, width, height, alt]) => ({
  width, height, alt,
  src: `${import.meta.env.BASE_URL}gallery/previews/gallery${id}.webp`,
  original: `${import.meta.env.BASE_URL}gallery/gallery${id}.webp`,
}))

export function Gallery({ full = false }) {
  const photos = full ? portraits : portraits.slice(0, 4)
  const [index, setIndex] = useState(null)
  const lightbox = useRef(null)
  const Heading = full ? 'h1' : 'h2'

  function step(offset) {
    setIndex(current => (current + offset + photos.length) % photos.length)
  }

  function navigate(event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      step(event.key === 'ArrowRight' ? 1 : -1)
    }
  }

  return (
    <section id="gallery" tabIndex={-1} aria-labelledby="gallery-title"
      className={`portrait-gallery${full ? ' portrait-gallery--full' : ''}`}>
      <div className="wrap">
        <div className="portrait-gallery__head">
          <div>
            <Label>Photo gallery</Label>
            <Heading id="gallery-title">A portrait <em>collection.</em></Heading>
          </div>
          {full
            ? <Action href={`${import.meta.env.BASE_URL}#gallery`} kind="outline" direction="left">Back to home</Action>
            : <Action href={`${import.meta.env.BASE_URL}gallery/`} kind="outline">View more</Action>}
        </div>
        <div className="portrait-wall">
          {photos.map((photo, position) => (
            <button type="button" key={photo.src} aria-label={`Enlarge photo: ${photo.alt}`}
              onClick={() => { setIndex(position); lightbox.current.showModal() }}>
              <Photo image={photo} eager={full && position === 0} />
              <span aria-hidden="true">+</span>
            </button>
          ))}
        </div>
        <dialog ref={lightbox} className="lightbox" aria-label="Enlarged portrait" onKeyDown={navigate}
          onClose={() => setIndex(null)}
          onClick={event => { if (event.target === event.currentTarget) lightbox.current.close() }}>
          {index !== null && <div className="lightbox__panel">
            <div className="lightbox__toolbar">
              <span aria-live="polite">Photograph {index + 1} of {photos.length}</span>
              <button type="button" onClick={() => lightbox.current.close()} aria-label="Close photograph">×</button>
            </div>
            <img src={photos[index].original} alt={photos[index].alt} />
            <div className="lightbox__toolbar lightbox__controls">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo"><Arrow direction="left" /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo"><Arrow /></button>
            </div>
          </div>}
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
