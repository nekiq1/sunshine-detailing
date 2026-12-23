import { useMemo, useState } from 'react'
import { Reveal } from '../components/Reveal'
import {
  calcServices,
  carClasses,
  formatPrice,
  type CarClassId,
} from '../data/calculator'

const groups = [...new Set(calcServices.map((s) => s.group))]

export function Calculator() {
  const [group, setGroup] = useState(groups[0])
  const [serviceId, setServiceId] = useState(
    () => calcServices.find((s) => s.group === groups[0])?.id ?? calcServices[0].id
  )
  const [carClass, setCarClass] = useState<CarClassId>('2')

  const inGroup = useMemo(
    () => calcServices.filter((s) => s.group === group),
    [group]
  )

  const service = calcServices.find((s) => s.id === serviceId) ?? inGroup[0]
  const estimate = service ? service.prices[carClass] : 0
  const isFrom = service?.from

  function selectGroup(g: string) {
    setGroup(g)
    const first = calcServices.find((s) => s.group === g)
    if (first) setServiceId(first.id)
  }

  function goBook() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    sessionStorage.setItem(
      'sunshine_quote',
      JSON.stringify({
        service: service?.title,
        carClass,
        estimate,
        isFrom,
      })
    )
    window.dispatchEvent(new Event('sunshine-quote'))
  }

  return (
    <section id="calc" className="py-14 sm:py-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <p className="text-orange-500 text-[11px] font-medium tracking-[0.2em] uppercase mb-1.5">
            Калькулятор
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Рассчитать</h2>
          <p className="text-zinc-500 mt-1.5 text-sm">Услуга + класс → ориентир по цене</p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
            <p className="text-[11px] text-zinc-500 mb-2">Категория</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {groups.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => selectGroup(g)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
                    group === g
                      ? 'bg-orange-500 text-black font-medium'
                      : 'bg-white/5 text-zinc-400'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            <p className="text-[11px] text-zinc-500 mb-2">Услуга</p>
            <div className="space-y-1.5 mb-4 max-h-48 overflow-y-auto">
              {inGroup.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setServiceId(s.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition-colors ${
                    serviceId === s.id
                      ? 'border-orange-500/50 bg-orange-500/10 text-white'
                      : 'border-white/8 text-zinc-400'
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>

            <p className="text-[11px] text-zinc-500 mb-2">Класс авто</p>
            <div className="grid grid-cols-4 gap-1.5 mb-5">
              {carClasses.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCarClass(c.id)}
                  className={`py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                    carClass === c.id
                      ? 'border-orange-500 bg-orange-500 text-black'
                      : 'border-white/10 text-zinc-400'
                  }`}
                >
                  {c.id}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
              <div>
                <p className="text-[11px] text-zinc-500">Ориентир</p>
                <p className="text-2xl font-semibold text-white mt-0.5">
                  {formatPrice(estimate, isFrom)}
                </p>
                <p className="text-xs text-zinc-500 mt-1 truncate">
                  {service?.title} · {carClass} кл.
                </p>
              </div>
              <button
                type="button"
                onClick={goBook}
                className="w-full py-3.5 rounded-full bg-orange-500 active:bg-orange-400 text-black text-sm font-medium"
              >
                Записаться с этой услугой
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
