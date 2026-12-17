export function Arrow({ direction = 'right' }) {
  const lines = {
    right: 'M3 8h10m-4-4 4 4-4 4',
    diagonal: 'M4 12 12 4M5 4h7v7',
    down: 'M8 3v10m-4-4 4 4 4-4',
    up: 'M8 13V3m-4 4 4-4 4 4',
    left: 'M13 8H3m4-4L3 8l4 4',
  }
  return <svg viewBox="0 0 16 16" width="18" height="18" fill="none" aria-hidden="true"><path d={lines[direction]} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

export function Action({ href, children, kind = 'solid', direction = 'diagonal' }) {
  return <a className={`action action--${kind}`} href={href}>{children}<Arrow direction={direction} /></a>
}

export function Label({ children }) {
  return <p className="eyebrow"><span aria-hidden="true" />{children}</p>
}

export function Monogram() {
  return <span className="monogram" aria-hidden="true">PG</span>
}

export function Photo({ image, className, eager = false, sizes }) {
  return <img className={className} src={image.src} srcSet={image.srcSet} sizes={sizes}
    width={image.width} height={image.height} alt={image.alt}
    loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : undefined} />
}
