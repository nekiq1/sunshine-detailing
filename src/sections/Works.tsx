import { Reveal } from '../components/Reveal'
import { works } from '../data/works'

export function Works() {
  return (
    <section id="works" className="py-16 sm:py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <p className="text-orange-500 text-[11px] font-medium tracking-[0.2em] uppercase mb-2">
                Портфолио
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight">Работы</h2>
            </div>
            <p className="text-xs text-zinc-500 hidden sm:block pb-1">Листайте →</p>
          </div>
        </Reveal>

        {/* Horizontal scroll strip — mobile-friendly */}
        <div className="relative -mx-4 sm:mx-0">
          <div
            className="flex gap-3 overflow-x-auto px-4 sm:px-0 pb-3 snap-x snap-mandatory scroll-smooth"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {works.map((w) => (
              <article
                key={w.id}
                className="snap-start shrink-0 w-[78vw] max-w-[300px] sm:w-[280px] rounded-2xl overflow-hidden border border-white/10 bg-zinc-900/50"
              >
                <div className="relative aspect-[4/3]">
                  <img
                    src={w.image}
                    alt={w.title}
                    width={480}
                    height={320}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute top-2.5 left-2.5 text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-black/55 text-zinc-200 border border-white/10">
                    {w.category}
                  </span>
                </div>
                <div className="p-3.5">
                  <h3 className="text-sm font-medium text-white leading-snug">{w.title}</h3>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{w.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
