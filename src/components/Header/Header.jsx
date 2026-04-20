import { useState, useEffect } from 'react'
import './Header.css'

const NAV_LINKS = [
  { href: '#inicio',      label: 'Inicio'      },
  { href: '#sobre-mi',    label: 'Sobre mí'    },
  { href: '#servicios',   label: 'Servicios'   },
  { href: '#trabajos',    label: 'Trabajos'    },
  { href: '#tecnologias', label: 'Tecnologías' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)
  const [active,   setActive]   = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)

      const sections = document.querySelectorAll('section[id]')
      let current = ''
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id
      })
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => {
    setOpen(false)
    document.body.style.overflow = ''
  }

  const toggleMenu = () => {
    setOpen(prev => {
      document.body.style.overflow = !prev ? 'hidden' : ''
      return !prev
    })
  }

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`}>
      <nav className="nav container">
        <a href="#inicio" className="nav__logo">
          <span className="nav__logo-bracket">&lt;</span>MI<span className="nav__logo-bracket">/&gt;</span>
        </a>

        <ul className={`nav__menu${open ? ' open' : ''}`}>
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={`nav__link${active === href.slice(1) ? ' active' : ''}`}
                onClick={handleLinkClick}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contacto" className="nav__link nav__link--cta" onClick={handleLinkClick}>
              Contacto
            </a>
          </li>
        </ul>

        <button
          className={`nav__toggle${open ? ' open' : ''}`}
          onClick={toggleMenu}
          aria-label="Abrir menú"
        >
          <span /><span /><span />
        </button>
      </nav>
    </header>
  )
}
