import { Reveal } from '../components/Reveal'

const items = [
  { n: '01', t: 'Честный прайс', d: 'Цены на сайте — те же, что в боксе' },
  { n: '02', t: '4 класса авто', d: 'От компакта до XTRA / J' },
  { n: '03', t: '5.0 на картах', d: '38 отзывов на Яндексе' },
  { n: '04', t: 'Центр Екб', d: 'Молодогвардейцев, 2Д' },
]

export function WhyUs() {
  return (
    <section className="py-12 sm:py-16 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {items.map((item, i) => (
            <Reveal key={item.n} delay={i * 0.05}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 h-full">
                <span className="text-[10px] font-mono text-orange-500/80">{item.n}</span>
                <h3 className="mt-2 text-sm sm:text-base font-medium text-white">{item.t}</h3>
                <p className="mt-1 text-xs text-zinc-500 leading-relaxed">{item.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
