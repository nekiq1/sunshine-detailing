import { motion, useReducedMotion } from 'framer-motion'

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden">
      {/* Full-bleed dark image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1600&h=1000&fit=crop&q=75"
          alt=""
          className="w-full h-full object-cover object-center scale-105"
          width={1600}
          height={1000}
          fetchPriority="high"
        />
        {/* Strong dark overlays for readable type */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-black/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_70%_40%,rgba(249,115,22,0.15),transparent)]" />
      </div>

      {/* Content bottom-left, GrafFar-like but cinematic */}
      <div className="relative max-w-6xl mx-auto w-full px-4 sm:px-6 pb-14 sm:pb-20 pt-28">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-[11px] sm:text-xs tracking-[0.18em] uppercase text-orange-400/90 font-medium">
              Sunshine · Екатеринбург
            </span>
          </div>

          <h1 className="text-[clamp(2.75rem,10vw,5rem)] font-semibold leading-[0.95] tracking-tight text-white">
            Авто
            <br />
            <span className="text-orange-500">сияет</span>
            <br />
            иначе.
          </h1>

          <p className="mt-5 text-zinc-400 text-sm sm:text-base leading-relaxed max-w-sm">
            Мойка · полировка · химчистка · защита.
            <br />
            Молодогвардейцев, 2Д
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#calc"
              className="inline-flex items-center justify-center min-w-[160px] px-6 py-3.5 rounded-full bg-orange-500 hover:bg-orange-400 text-black text-sm font-semibold transition-colors shadow-[0_0_32px_rgba(249,115,22,0.35)]"
            >
              Рассчитать
            </a>
            <a
              href="#works"
              className="inline-flex items-center justify-center min-w-[140px] px-6 py-3.5 rounded-full border border-white/25 hover:bg-white/5 text-white text-sm transition-colors"
            >
              Работы
            </a>
          </div>
        </motion.div>

        {/* Bottom meta bar */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-12 sm:mt-16 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm border-t border-white/10 pt-5"
        >
          <div className="flex items-center gap-2">
            <span className="text-orange-400 font-semibold text-base">5.0</span>
            <span className="text-zinc-500">38 отзывов на Яндексе</span>
          </div>
          <span className="hidden sm:inline w-px h-4 bg-zinc-700" />
          <a href="tel:+79090006944" className="text-zinc-400 hover:text-white transition-colors">
            +7 (909) 000-69-44
          </a>
          <span className="hidden sm:inline w-px h-4 bg-zinc-700" />
          <a href="#prices" className="text-zinc-500 hover:text-orange-400 transition-colors">
            Прайс →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
