
import { useEffect, useRef, useState } from 'react'
import { navigation, profile } from '../data/profile'
import { Arrow, Monogram } from './UI'

export default function FloatingNavbar({ galleryPage = false }) {
  const home = galleryPage ? import.meta.env.BASE_URL : ''
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let frame = 0

    const update = () => {
      const line = window.innerHeight * 0.32

      const visible = navigation
        .map(([id]) => [
          id,
          document.getElementById(id)?.getBoundingClientRect().top
        ])
        .filter(([, top]) => top <= line)
        .sort((a, b) => b[1] - a[1])

      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      setActive(galleryPage ? 'gallery' : atBottom ? 'contact' : visible[0]?.[0] ?? 'home')
      setScrolled(window.scrollY > 34)
      frame = 0
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const desktop = matchMedia('(min-width: 1080px)')

    const closeOnDesktop = ({ matches }) => {
      if (matches) menu.current?.close()
    }

    update()

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    desktop.addEventListener('change', closeOnDesktop)

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      desktop.removeEventListener('change', closeOnDesktop)
      cancelAnimationFrame(frame)
    }
  }, [galleryPage])

  function openMenu() {
    menu.current.showModal()
    setMenuOpen(true)
  }

  function chooseSection(event) {
    const target = document.querySelector(event.currentTarget.hash)
    menu.current.close()
    target?.focus({ preventScroll: true })
  }

  return (
    <header className={scrolled ? 'floating-header floating-header--scrolled' : 'floating-header'}>
      <div className="floating-bar">
        <a
          href={`${home}#home`}
          aria-label={`${profile.name}, home`}
          className="nav-logo"
        >
          <img
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt=""
          />
        </a>

        <nav
          className="floating-links"
          aria-label="Main navigation"
        >
          {navigation.map(([id, title]) => (
            <a
              key={id}
              href={`${id === 'gallery' ? '' : home}#${id}`}
              aria-current={active === id ? 'location' : undefined}
            >
              {title}
            </a>
          ))}
        </nav>

        <a className="floating-contact" href={`${home}#contact`}>Get In Touch <Arrow /></a>

        <button
          className="menu-trigger"
          type="button"
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
          aria-expanded={menuOpen}
          onClick={openMenu}
        >
          Menu <span aria-hidden="true" />
        </button>

      </div>

      <dialog
        id="mobile-menu"
        ref={menu}
        className="mobile-menu"
        aria-label="Main menu"
        onClose={() => setMenuOpen(false)}
      >
        <div className="mobile-menu__head">
          <Monogram />

          <button
            type="button"
            onClick={() => menu.current.close()}
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav aria-label="Mobile navigation">
          {navigation.map(([id, title], index) => (
            <a
              key={id}
              href={`${id === 'gallery' ? '' : home}#${id}`}
              onClick={chooseSection}
              style={{ '--menu-index': index }}
              aria-current={active === id ? 'location' : undefined}
            >
              {title}
              <Arrow direction="diagonal" />
            </a>
          ))}
        </nav>

        <p>{profile.role}</p>

      </dialog>
    </header>
  )
}

