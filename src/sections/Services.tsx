import { Reveal } from '../components/Reveal'
import { serviceCards } from '../data/works'

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-orange-500 text-[11px] font-medium tracking-[0.2em] uppercase mb-2">
                Услуги
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Что делаем</h2>
            </div>
            <a href="#calc" className="text-sm text-zinc-500 hover:text-orange-400 hidden sm:inline">
              Рассчитать →
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {serviceCards.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.04}>
              <a
                href="#calc"
                className="group relative block overflow-hidden rounded-2xl border border-white/10 h-[170px] sm:h-[200px]"
              >
                <img
                  src={s.image}
                  alt={s.title}
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />
                <div className="absolute inset-0 p-5 flex flex-col justify-end">
                  <h3 className="text-lg font-medium text-white">{s.title}</h3>
                  <p className="text-xs text-zinc-400 mt-1">{s.subtitle}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
