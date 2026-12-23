export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <a href="#" className="flex items-center gap-2">
          <img src="/logo.svg" alt="" width={24} height={24} className="w-6 h-6 rounded-full" />
          <span className="text-white font-medium">Sunshine</span>
          <span className="text-zinc-600">Detailing</span>
        </a>
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm">
          <a href="tel:+79090006944" className="hover:text-white transition-colors">
            +7 (909) 000-69-44
          </a>
          <a href="#admin" className="hover:text-white transition-colors">
            Админ
          </a>
          <a
            href="https://yandex.ru/maps/org/sanshayn/175878431811/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Карта
          </a>
        </div>
        <div className="text-[11px] text-zinc-600">© {new Date().getFullYear()}</div>
      </div>
    </footer>
  )
}
