import { useState, type FormEvent } from 'react'

export function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    // Simulate send — in real project connect to API / Telegram / email
    setTimeout(() => {
      setLoading(false)
      setSent(true)
    }, 900)
  }

  return (
    <section id="contact" className="py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-14">
          <div>
            <p className="text-orange-500 text-sm font-medium tracking-widest uppercase mb-3">
              Контакты
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
              Запишитесь или задайте вопрос
            </h2>
            <div className="space-y-5 text-zinc-400">
              <div>
                <div className="text-xs uppercase tracking-wider text-zinc-500 mb-1">Адрес</div>
                <div className="text-white">Екатеринбург, ул. Молодогвардейцев, 2Д</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-zinc-500 mb-1">Телефон</div>
                <a href="tel:+79090006944" className="text-white hover:text-orange-400 transition-colors">
                  +7 (909) 000-69-44
                </a>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-zinc-500 mb-1">Режим работы</div>
                <div className="text-white">По записи · уточняйте по телефону</div>
              </div>
              <div className="pt-2">
                <a
                  href="https://yandex.ru/maps/org/sanshayn/175878431811/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-orange-400 hover:text-orange-300"
                >
                  Открыть на Яндекс Картах
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white/[0.03] border border-white/5 p-6 sm:p-8">
            {sent ? (
              <div className="text-center py-10">
                <div className="text-4xl mb-4">✓</div>
                <h3 className="text-xl font-medium mb-2">Заявка отправлена</h3>
                <p className="text-zinc-400 text-sm">
                  Мы свяжемся с вами в ближайшее время для подтверждения.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm text-orange-400 hover:text-orange-300"
                >
                  Отправить ещё
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-zinc-500 mb-1.5">Ваше имя</label>
                  <input
                    required
                    name="name"
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-orange-500/50 outline-none transition-colors text-white placeholder:text-zinc-600"
                    placeholder="Иван"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-500 mb-1.5">Телефон</label>
                  <input
                    required
                    name="phone"
                    type="tel"
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-orange-500/50 outline-none transition-colors text-white placeholder:text-zinc-600"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-500 mb-1.5">Автомобиль и пожелания</label>
                  <textarea
                    name="message"
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-orange-500/50 outline-none transition-colors text-white placeholder:text-zinc-600 resize-none"
                    placeholder="Марка, модель, интересующие услуги..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-black font-medium transition-colors"
                >
                  {loading ? 'Отправляем...' : 'Отправить заявку'}
                </button>
                <p className="text-xs text-zinc-600 text-center">
                  Нажимая кнопку, вы соглашаетесь на обработку персональных данных
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
