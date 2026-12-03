import { useMemo, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { MAX_DOORS, doorTypes, options, regionSurcharge, type DoorType, type OptionId } from '../data/pricing'
import { SectionHead, Wrap, btn } from './ui'

const rub = (n: number) => n.toLocaleString('ru-RU') + ' ₽'
const doorsWord = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? 'дверь' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'двери' : 'дверей')

export function Calculator({ onSend }: { onSend: (summary: string) => void }) {
  const [type, setType] = useState<DoorType>('standard')
  const [count, setCount] = useState(2)
  const [region, setRegion] = useState<'spb' | 'lo'>('spb')
  const [opts, setOpts] = useState<OptionId[]>(['extensions'])

  const calc = useMemo(() => {
    const t = doorTypes.find((d) => d.id === type)!
    const lines: [string, number][] = [[`${t.label} × ${count}`, t.price * count]]
    options.filter((o) => opts.includes(o.id)).forEach((o) => lines.push([`${o.label} × ${count}`, o.price * count]))
    if (region === 'lo') lines.push(['Выезд в Ленинградскую область', regionSurcharge])
    return { lines, total: lines.reduce((s, [, v]) => s + v, 0), t }
  }, [type, count, region, opts])

  const countLabel = count >= MAX_DOORS ? `${MAX_DOORS}+` : String(count)
  const summary = [
    `Расчёт с сайта: ${calc.t.label}, ${countLabel} ${doorsWord(count)}`,
    region === 'spb' ? 'в пределах КАД' : 'Ленинградская область',
    opts.length ? 'опции: ' + options.filter((o) => opts.includes(o.id)).map((o) => o.label.toLowerCase()).join(', ') : 'без доп. опций',
    `ориентировочно ${count >= MAX_DOORS ? 'от ' : ''}${rub(calc.total)}`,
  ].join('; ')

  const toggle = (id: OptionId) => setOpts((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))

  return (
    <section id="calculator" className="scroll-mt-20 py-14 md:py-20">
      <Wrap>
        <SectionHead kicker="Калькулятор" title="Сколько стоит установка: посчитайте за минуту" />
        <div className="grid gap-3 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="grid gap-8 rounded-3xl bg-white p-5 sm:p-8">
            <fieldset>
              <legend className="mb-3 text-sm text-muted">Тип двери</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {doorTypes.map((d) => (
                  <label key={d.id} className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition-colors ${type === d.id ? 'border-oak bg-[#FFF1EC]' : 'border-line hover:border-muted'}`}>
                    <input type="radio" name="door-type" id={`type-${d.id}`} checked={type === d.id} onChange={() => setType(d.id)} className="mt-1 h-4 w-4 accent-oak" />
                    <span>
                      <span className="block font-medium">{d.label}</span>
                      <span className="block text-sm text-muted">{d.hint}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <label htmlFor="door-count" className="text-sm text-muted">
                  Количество дверей
                </label>
                <span className="text-2xl font-semibold tabular-nums text-oak">{countLabel}</span>
              </div>
              <div className="flex items-center gap-3">
                <button type="button" aria-label="Меньше" onClick={() => setCount((c) => Math.max(1, c - 1))} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-line hover:border-ink">
                  <Minus strokeWidth={1.5} className="h-4 w-4" />
                </button>
                <input id="door-count" type="range" min={1} max={MAX_DOORS} value={count} onChange={(e) => setCount(+e.target.value)} className="range w-full" />
                <button type="button" aria-label="Больше" onClick={() => setCount((c) => Math.min(MAX_DOORS, c + 1))} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-line hover:border-ink">
                  <Plus strokeWidth={1.5} className="h-4 w-4" />
                </button>
              </div>
            </div>

            <fieldset>
              <legend className="mb-3 text-sm text-muted">Где объект</legend>
              <div className="grid grid-cols-2 rounded-full border-2 border-line p-1">
                {(
                  [
                    ['spb', 'В пределах КАД'],
                    ['lo', 'Ленобласть'],
                  ] as const
                ).map(([id, label]) => (
                  <button key={id} type="button" aria-pressed={region === id} onClick={() => setRegion(id)} className={`min-h-[44px] rounded-full text-[15px] font-medium transition-colors ${region === id ? 'bg-ink text-sun' : 'text-ink hover:bg-stone'}`}>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-sm text-muted">Дополнительно</legend>
              <div className="grid gap-2">
                {options.map((o) => (
                  <label key={o.id} htmlFor={`opt-${o.id}`} className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-line px-4 py-3 hover:border-muted">
                    <input id={`opt-${o.id}`} type="checkbox" checked={opts.includes(o.id)} onChange={() => toggle(o.id)} className="h-5 w-5 shrink-0 accent-oak" />
                    <span className="flex-1">{o.label}</span>
                    <span className="whitespace-nowrap text-sm tabular-nums text-muted">+{rub(o.price)}/шт</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="rounded-3xl bg-sky p-5 text-white sm:p-8">
            <div className="lg:sticky lg:top-24">
              <p className="text-sm text-white/80">Ориентировочная стоимость работ</p>
              <p className="mt-2 text-[clamp(2.6rem,6vw,4rem)] font-semibold leading-none tracking-tightest tabular-nums">
                {count >= MAX_DOORS && <span className="mr-2 font-serif text-3xl font-normal italic">от</span>}
                {rub(calc.total)}
              </p>
              <ul className="mt-6 divide-y divide-white/25 border-y border-white/25 text-[15px]">
                {calc.lines.map(([l, v]) => (
                  <li key={l} className="flex justify-between gap-4 py-2.5">
                    <span className="text-white/85">{l}</span>
                    <span className="whitespace-nowrap tabular-nums">{rub(v)}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => onSend(summary)} className={`${btn.oak} mt-6 w-full`}>
                Отправить расчёт Вадиму
              </button>
              <p className="mt-5 text-[13px] leading-relaxed text-white/80">
                Расчёт является ориентировочным и не является публичной офертой (ст. 437 ГК РФ). Точную стоимость назову после уточнения деталей.
              </p>
              <p className="mt-3 text-[13px] font-medium text-sun">Демо: цены в калькуляторе примерные, Вадим заменит их на свои.</p>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  )
}
