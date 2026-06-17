import { useEffect, useState } from 'react'

const ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Wins', href: '#stats' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
]

export default function Nav({ content }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="nav__brand" href="#top">
        <span className="nav__mark" aria-hidden="true">
          {content.firstName?.[0] ?? 'U'}
        </span>
        <span className="nav__name">{content.firstName}</span>
      </a>

      <nav className="nav__links" aria-label="Primary">
        {ITEMS.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a className="nav__cta" href="#contact">
        Say hi <span aria-hidden="true">👋</span>
      </a>
    </header>
  )
}
