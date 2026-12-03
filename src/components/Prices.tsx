import { prices } from '../data/pricing'
import { SectionHead, Wrap, btn } from './ui'

const rub = (n: number) => n.toLocaleString('ru-RU') + ' ₽'

export function Prices({ onLead }: { onLead: () => void }) {
  return (
    <section id="prices" className="scroll-mt-20 py-14 md:py-20">
      <Wrap>
        <SectionHead kicker="Цены" title="Сколько стоит установка" />
        <div className="grid gap-3 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <ul className="rounded-3xl bg-white px-5 sm:px-8">
            {prices.map((p) => (
              <li key={p.title} className="flex items-baseline justify-between gap-4 border-b border-line py-4 last:border-0">
                <span>
                  <span className="block font-medium">{p.title}</span>
                  {p.note && <span className="block text-sm text-muted">{p.note}</span>}
                </span>
                <span className="whitespace-nowrap text-lg font-semibold tabular-nums text-oak">от {rub(p.from)}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col rounded-3xl bg-sky p-6 text-white sm:p-8">
            <p className="text-2xl font-semibold leading-tight tracking-tight">Точную цену назову после фото проёма или замера</p>
            <p className="mt-3 text-white/85">Пену, крепёж и расходники привожу сам. Цена, о которой договорились, после начала работ не растёт.</p>
            <button onClick={onLead} className={`${btn.oak} mt-6 w-full sm:w-fit`}>
              Вызвать на замер
            </button>
            <p className="mt-auto pt-6 text-[13px] leading-relaxed text-white/80">
              Цены ориентировочные и не являются публичной офертой (ст. 437 ГК РФ).
            </p>
          </div>
        </div>
      </Wrap>
    </section>
  )
}
