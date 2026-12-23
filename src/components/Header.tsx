import { useState, useEffect } from 'react'

const nav = [
  { label: 'Услуги', href: '#services' },
  { label: 'Работы', href: '#works' },
  { label: 'Расчёт', href: '#calc' },
  { label: 'Цены', href: '#prices' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Контакты', href: '#contact' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-[#0a0a0b]/95 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
        <a href="#" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <img src="/logo.svg" alt="" width={28} height={28} className="w-7 h-7 rounded-full" />
          <span className="text-sm font-semibold text-white">Sunshine</span>
        </a>

        <nav className="hidden lg:flex items-center gap-6 text-sm text-zinc-400">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-white transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#calc"
            className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full bg-orange-500 text-black text-sm font-medium"
          >
            Рассчитать
          </a>
          <button
            type="button"
            className="lg:hidden p-2 -mr-1 text-zinc-300"
            onClick={() => setOpen(!open)}
            aria-label="Меню"
          >
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/5 px-4 py-2 pb-4 space-y-0.5">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block py-2.5 text-sm text-zinc-300"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#admin"
            className="block py-2.5 text-sm text-zinc-600"
            onClick={() => setOpen(false)}
          >
            Админ
          </a>
        </div>
      )}
    </header>
  )
}
