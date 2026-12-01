import { useEffect, useState } from 'react'
import { navLinks } from '../data/content'

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-white/90 shadow-sm backdrop-blur-md dark:bg-stone-900/90'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <a
          href="#top"
          className={`font-serif text-2xl font-bold tracking-wide ${
            solid ? 'text-stone-900 dark:text-white' : 'text-white'
          }`}
        >
          Olivo<span className="text-gold-500">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-gold-500 ${
                  solid ? 'text-stone-600 dark:text-stone-300' : 'text-stone-200'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className={`grid h-10 w-10 place-items-center rounded-full text-lg transition-colors hover:bg-stone-500/15 ${
              solid ? 'text-stone-700 dark:text-stone-200' : 'text-white'
            }`}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>

          <a
            href="#booking"
            className="hidden rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-stone-900 transition hover:bg-gold-400 sm:inline-block"
          >
            Reserve
          </a>

          {/* Burger */}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="relative h-10 w-10 lg:hidden"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`absolute left-2 h-0.5 w-6 rounded transition-all duration-300 ${
                  solid ? 'bg-stone-900 dark:bg-white' : 'bg-white'
                } ${
                  i === 0 ? (open ? 'top-5 rotate-45' : 'top-3') : ''
                } ${i === 1 ? (open ? 'top-5 opacity-0' : 'top-5') : ''} ${
                  i === 2 ? (open ? 'top-5 -rotate-45' : 'top-7') : ''
                }`}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden bg-white transition-[max-height] duration-500 dark:bg-stone-900 lg:hidden ${
          open ? 'max-h-[100dvh]' : 'max-h-0'
        }`}
      >
        <ul className="flex h-[calc(100dvh-5rem)] flex-col gap-2 px-5 py-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-serif text-2xl text-stone-800 hover:text-gold-500 dark:text-stone-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
