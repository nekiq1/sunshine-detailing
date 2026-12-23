import { useState, useEffect, type FormEvent } from 'react'
import { Reveal } from '../components/Reveal'

export function MapContact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const apply = () => {
      try {
        const raw = sessionStorage.getItem('sunshine_quote')
        if (!raw) return
        const q = JSON.parse(raw) as { service?: string; carClass?: string; estimate?: number; isFrom?: boolean }
        const price = q.estimate != null
          ? (q.isFrom ? `от ${q.estimate.toLocaleString('ru-RU')} ₽` : `${q.estimate.toLocaleString('ru-RU')} ₽`)
          : ''
        setMessage([q.service, q.carClass ? `класс ${q.carClass}` : '', price].filter(Boolean).join(' · '))
      } catch { /* ignore */ }
    }
    apply()
    window.addEventListener('sunshine-quote', apply)
    return () => window.removeEventListener('sunshine-quote', apply)
  }, [])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
    }, 800)
  }

  return (
    <section id="contact" className="py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <p className="text-orange-500 text-xs font-medium tracking-[0.2em] uppercase mb-3">Контакты</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-10">
            Студия и запись
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Map */}
          <Reveal>
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
              <iframe
                title="Sunshine Detailing на карте"
                src="https://yandex.ru/map-widget/v1/?um=constructor%3A&ll=60.668621%2C56.784235&z=16&pt=60.668621,56.784235,pm2rdm&l=map"
                className="w-full h-full min-h-[280px] lg:min-h-[420px] border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-zinc-400">
              <div>
                <span className="text-zinc-500 text-xs uppercase tracking-wider block mb-0.5">Адрес</span>
                <span className="text-white">Екатеринбург, ул. Молодогвардейцев, 2Д</span>
              </div>
              <div>
                <span className="text-zinc-500 text-xs uppercase tracking-wider block mb-0.5">Телефон</span>
                <a href="tel:+79090006944" className="text-white hover:text-orange-400 transition-colors">
                  +7 (909) 000-69-44
                </a>
              </div>
              <a
                href="https://yandex.ru/maps/org/sanshayn/175878431811/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 self-end"
              >
                Открыть в Яндекс.Картах →
              </a>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 sm:p-7 h-full">
              {sent ? (
                <div className="text-center py-12">
                  <div className="text-3xl text-orange-500 mb-3">✓</div>
                  <h3 className="text-xl font-medium mb-2">Заявка отправлена</h3>
                  <p className="text-zinc-400 text-sm">Мы перезвоним для подтверждения записи.</p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 text-sm text-orange-400 hover:text-orange-300"
                  >
                    Отправить ещё
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-medium mb-1">Заявка / расчёт</h3>
                  <p className="text-sm text-zinc-500 mb-4">Оставьте контакты — подберём услугу и время.</p>
                  <div>
                    <label className="block text-xs text-zinc-500 mb-1.5">Имя</label>
                    <input
                      required
                      name="name"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-orange-500/50 outline-none text-white placeholder:text-zinc-600 text-sm"
                      placeholder="Как к вам обращаться"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-500 mb-1.5">Телефон</label>
                    <input
                      required
                      name="phone"
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-orange-500/50 outline-none text-white placeholder:text-zinc-600 text-sm"
                      placeholder="+7 (___) ___-__-__"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-500 mb-1.5">Авто и пожелания</label>
                    <textarea
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-orange-500/50 outline-none text-white placeholder:text-zinc-600 text-sm resize-none"
                      placeholder="Марка, услуга, удобное время..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-black font-medium transition-colors text-sm"
                  >
                    {loading ? 'Отправляем...' : 'Отправить заявку'}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
