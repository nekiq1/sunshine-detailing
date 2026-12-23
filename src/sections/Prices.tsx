import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { priceSections, classLabels, classFull, type CarClass } from '../data/prices'

const classes: CarClass[] = ['1', '2', '3', '4']

export function Prices() {
  const [tab, setTab] = useState(0)
  const [carClass, setCarClass] = useState<CarClass>('2')
  const section = priceSections[tab]

  return (
    <section id="prices" className="py-14 sm:py-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6">
            <div>
              <p className="text-orange-500 text-[11px] font-medium tracking-[0.2em] uppercase mb-1.5">
                Price list
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Прайс-лист</h2>
            </div>
            <a
              href="#calc"
              className="self-start px-4 py-2 rounded-full bg-orange-500 text-black text-sm font-medium"
            >
              Калькулятор
            </a>
          </div>
        </Reveal>

        {/* Class filter — primary on mobile */}
        <Reveal delay={0.03}>
          <p className="text-xs text-zinc-500 mb-2">Класс авто</p>
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2 mb-5">
            {classes.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCarClass(c)}
                className={`rounded-xl py-2.5 sm:py-3 text-center transition-colors border ${
                  carClass === c
                    ? 'bg-orange-500 border-orange-500 text-black'
                    : 'bg-white/[0.03] border-white/10 text-zinc-400'
                }`}
              >
                <span className="block text-sm font-semibold">{c}</span>
                <span
                  className={`block text-[9px] sm:text-[10px] mt-0.5 leading-tight ${
                    carClass === c ? 'text-black/60' : 'text-zinc-600'
                  }`}
                >
                  {c === '1' && 'A B C'}
                  {c === '2' && 'D E SUV'}
                  {c === '3' && 'F S M'}
                  {c === '4' && 'XTRA'}
                </span>
              </button>
            ))}
          </div>
          <p className="text-[11px] text-zinc-600 mb-4 -mt-2">
            Выбран: {classFull[carClass]}
          </p>
        </Reveal>

        {/* Category tabs */}
        <Reveal delay={0.05}>
          <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 mb-4">
            {priceSections.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setTab(i)}
                className={`shrink-0 px-3.5 py-2 rounded-full text-xs transition-colors ${
                  tab === i
                    ? 'bg-white text-black font-medium'
                    : 'bg-white/5 text-zinc-400'
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Single-class list — clean on phone */}
        <Reveal delay={0.06}>
          <div className="rounded-2xl border border-white/10 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-orange-500/10 border-b border-white/5">
              <span className="text-xs font-medium text-orange-400">{section.title}</span>
              <span className="text-[11px] text-zinc-500">{classLabels[carClass]}</span>
            </div>

            <ul>
              {section.rows.map((row, i) => (
                <li
                  key={i}
                  className={`px-4 py-3.5 flex items-start justify-between gap-3 ${
                    i > 0 ? 'border-t border-white/[0.06]' : ''
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-sm text-zinc-100 font-medium leading-snug">{row.name}</div>
                    {row.desc && (
                      <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed line-clamp-2">
                        {row.desc}
                      </p>
                    )}
                    {row.note && (
                      <p className="text-[10px] text-orange-500/50 mt-1">*{row.note}</p>
                    )}
                  </div>
                  <div className="shrink-0 text-sm font-medium text-white tabular-nums pt-0.5 text-right">
                    {row.prices[carClass] ?? '—'}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-3 text-[11px] text-zinc-600 leading-relaxed">
            При сильном загрязнении возможна доплата.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
