import logo from '../assets/logo.webp'

const links = [
  { label: 'Partidos', href: '#partidos' },
  { label: 'Noticias', href: '#noticias' },
  { label: 'Sobre el show', href: '#sobre' },
  { label: 'Twitch', href: '#twitch' },
  { label: 'Redes', href: '#redes' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b-4 border-ink bg-cream/95 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo} alt="Futbol Club Podcast" className="h-12 w-12 rounded-full" />
          <span className="font-display text-sm text-maroon sm:text-base">
            FUTBOL CLUB
            <br />
            PODCAST
          </span>
        </a>
        <ul className="hidden gap-6 font-semibold text-ink sm:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-rust">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
