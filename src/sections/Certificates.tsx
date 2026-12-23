import { Reveal } from '../components/Reveal'

export function Certificates() {
  return (
    <section id="certificates" className="py-16 sm:py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <Reveal>
            <p className="text-orange-500 text-[11px] font-medium tracking-[0.2em] uppercase mb-2">
              Подарки
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight">
              Подарочный
              <br />
              сертификат
            </h2>
            <p className="text-zinc-400 mt-4 text-sm leading-relaxed max-w-md">
              На любую сумму — мойка, полировка, химчистка или комплекс. Оформим за несколько
              минут, вручим в конверте.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                { t: 'Любая сумма', d: 'От 1 000 ₽, без «сгорания» в ближайший месяц' },
                { t: 'Любая услуга', d: 'Получатель сам выберет из прайса' },
                { t: 'Быстро', d: 'Можно забрать в студии в день заказа' },
              ].map((item) => (
                <li key={item.t} className="flex gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                  <div>
                    <div className="text-sm text-white font-medium">{item.t}</div>
                    <div className="text-xs text-zinc-500 mt-0.5">{item.d}</div>
                  </div>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="inline-flex mt-8 px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-400 text-black text-sm font-medium transition-colors"
            >
              Заказать сертификат
            </a>
          </Reveal>

          <Reveal delay={0.08}>
            {/* Certificate visual */}
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-6 bg-orange-500/15 blur-3xl rounded-full pointer-events-none" />
              <div className="relative rounded-2xl overflow-hidden border border-orange-500/30 bg-gradient-to-br from-zinc-900 via-[#12110f] to-black shadow-[0_0_50px_rgba(249,115,22,0.12)]">
                {/* top bar */}
                <div className="h-1.5 bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600" />
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-2 mb-8">
                    <img src="/logo.svg" alt="" className="w-8 h-8 rounded-full" />
                    <div>
                      <div className="text-xs font-semibold tracking-wide text-white">SUNSHINE</div>
                      <div className="text-[10px] text-zinc-500 tracking-widest">DETAILING</div>
                    </div>
                  </div>

                  <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
                    Подарочный сертификат
                  </p>
                  <p className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                    На любую
                    <br />
                    <span className="text-orange-500">сумму</span>
                  </p>

                  <div className="mt-8 pt-6 border-t border-white/10 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] text-zinc-600 uppercase tracking-wider">Студия</p>
                      <p className="text-xs text-zinc-400 mt-0.5">Молодогвардейцев, 2Д</p>
                    </div>
                    <span className="text-[10px] px-3 py-1.5 rounded-full border border-orange-500/40 text-orange-400 font-medium tracking-wide">
                      GIFT
                    </span>
                  </div>
                </div>

                {/* subtle car silhouette strip */}
                <div className="relative h-20 overflow-hidden border-t border-white/5">
                  <img
                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=200&fit=crop&q=60"
                    alt=""
                    className="w-full h-full object-cover opacity-40"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
