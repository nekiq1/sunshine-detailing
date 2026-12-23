import { Reveal } from '../components/Reveal'
import { reviews, stats } from '../data/reviews'

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 text-orange-500" aria-label={`${n} из 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < n ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export function Reviews() {
  return (
    <section id="reviews" className="py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <div>
              <p className="text-orange-500 text-xs font-medium tracking-[0.2em] uppercase mb-3">Отзывы</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Что говорят клиенты</h2>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div>
                <span className="text-3xl font-semibold text-white">{stats.rating.toFixed(1)}</span>
                <span className="text-zinc-500 ml-2">/ 5 · {stats.total} оценок</span>
              </div>
              <div className="hidden sm:block text-zinc-500">
                Мойка {stats.washPositive}% · Персонал {stats.staffPositive}%
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.05}>
              <article className="h-full p-5 rounded-2xl bg-white/[0.025] border border-white/[0.06] flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <Stars n={r.rating} />
                  <span className="text-xs text-zinc-600">{r.date}</span>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed flex-1">{r.text}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-white">{r.author}</span>
                  {r.tags && (
                    <div className="flex gap-1.5">
                      {r.tags.map((t) => (
                        <span key={t} className="text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-white/5 text-zinc-500">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 text-center">
            <a
              href="https://yandex.ru/maps/org/sanshayn/175878431811/reviews/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-orange-400 hover:text-orange-300 transition-colors"
            >
              Все отзывы на Яндекс Картах →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
