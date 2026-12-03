import { Phone, Send } from 'lucide-react'
import { SITE, telegramHref } from '../config'
import { Portrait, Wrap, btn } from './ui'

function DoorDrawing() {
  const draw = (delay: number) => ({ pathLength: 1, className: 'draw', style: { animationDelay: `${delay}s` } })
  const hatch = Array.from({ length: 26 }, (_, i) => i * 18)
  return (
    <svg viewBox="0 0 360 440" className="h-full w-full" role="img" aria-label="Чертёж двери 800 на 2000 мм">
      <defs>
        <clipPath id="wl">
          <rect x="0" y="0" width="92" height="400" />
        </clipPath>
        <clipPath id="wr">
          <rect x="268" y="0" width="92" height="400" />
        </clipPath>
      </defs>
      {/* стена со штриховкой */}
      {(['wl', 'wr'] as const).map((id) => (
        <g key={id} clipPath={`url(#${id})`}>
          {hatch.map((x) => (
            <line key={x} x1={x - 200} y1="400" x2={x + 200} y2="0" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          ))}
        </g>
      ))}
      <rect x="92" y="0" width="176" height="40" fill="none" />
      <line x1="0" y1="400" x2="360" y2="400" stroke="#fff" strokeWidth="2" />
      <rect x="104" y="52" width="152" height="348" fill="#E0451C" />
      {/* коробка и полотно */}
      <path d="M92 400 V40 H268 V400" fill="none" stroke="#fff" strokeWidth="3" {...draw(0)} />
      <path d="M104 400 V52 H256 V400" fill="none" stroke="#fff" strokeWidth="1.5" {...draw(0.2)} />
      <rect x="124" y="76" width="112" height="128" fill="none" stroke="#FFC22E" strokeWidth="2" {...draw(0.5)} />
      <rect x="124" y="222" width="112" height="152" fill="none" stroke="#FFC22E" strokeWidth="2" {...draw(0.6)} />
      <rect x="236" y="210" width="16" height="5" rx="2.5" fill="#FFC22E" />
      <rect x="105" y="96" width="3" height="22" fill="#fff" />
      <rect x="105" y="320" width="3" height="22" fill="#fff" />
      {/* размерные линии */}
      <g stroke="#fff" strokeWidth="1" fill="none">
        <line x1="104" y1="420" x2="256" y2="420" />
        <line x1="104" y1="412" x2="104" y2="428" />
        <line x1="256" y1="412" x2="256" y2="428" />
        <line x1="300" y1="52" x2="300" y2="400" />
        <line x1="292" y1="52" x2="308" y2="52" />
        <line x1="292" y1="400" x2="308" y2="400" />
      </g>
      <g fontFamily="Golos Text" fontSize="13" fill="#fff" style={{ paintOrder: 'stroke', stroke: '#2D5BFF', strokeWidth: 5 }}>
        <text x="180" y="436" textAnchor="middle">800</text>
        <text x="300" y="232" textAnchor="middle" transform="rotate(-90 300 232)">2000</text>
      </g>
      <text x="22" y="28" fontFamily="Cormorant Garamond" fontStyle="italic" fontSize="21" fill="#FFC22E">зазор 3 мм, ± 1 мм по уровню</text>
    </svg>
  )
}

const facts = [
  ['10+', 'лет практики'],
  ['Гарантия', 'на монтаж'],
  ['Без пыли', 'и посредников'],
]

export function Hero({ onCalc }: { onCalc: () => void }) {
  return (
    <section id="top" className="bg-sun pb-14 pt-8 md:pb-16 md:pt-12">
      <Wrap className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <div className="flex flex-col">
          <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[13px] font-medium text-ink">
            <span className="h-2 w-2 rounded-full bg-oak" />
            Санкт-Петербург и Ленинградская область
          </p>
          <h1 className="text-[clamp(2.3rem,5.6vw,4.5rem)] font-semibold leading-[1.02] tracking-tightest text-ink">
            Идеальная геометрия ваших дверей
          </h1>
          <p className="mt-4 font-serif text-[clamp(1.5rem,2.8vw,2.1rem)] font-semibold italic leading-tight text-pine">
            Установка любой сложности с точностью до миллиметра
          </p>
          <p className="mt-6 max-w-[54ch] text-[17px] leading-relaxed text-ink/80">
            Частный мастер Вадим Давыдов. Больше 10 лет в СПб и ЛО, от новостроек до старого фонда. Работаю с пылеудалением, после монтажа остаётся порядок.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={onCalc} className={btn.dark}>
              Рассчитать стоимость
            </button>
            <a href={SITE.phoneHref} className={btn.line}>
              <Phone strokeWidth={1.5} className="h-[18px] w-[18px]" /> Позвонить Вадиму
            </a>
            <a href={telegramHref} target="_blank" rel="noopener" className="inline-flex min-h-[48px] items-center gap-2 px-3 text-[15px] text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-oak">
              <Send strokeWidth={1.5} className="h-[18px] w-[18px]" /> Telegram
            </a>
          </div>
          <dl className="mt-auto grid grid-cols-3 border-t-2 border-ink pt-6 max-lg:mt-10">
            {facts.map(([a, b], i) => (
              <div key={a} className={`pr-3 ${i ? 'border-l border-ink/20 pl-3 sm:pl-5' : ''}`}>
                <dt className="text-[clamp(1.15rem,2.4vw,1.75rem)] font-semibold tracking-tight text-ink">{a}</dt>
                <dd className="mt-1 text-[13px] leading-snug text-ink/75 sm:text-sm">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="aspect-[9/11] rounded-3xl bg-sky p-4 sm:p-8 lg:aspect-auto lg:h-full lg:min-h-[500px]">
            <DoorDrawing />
          </div>
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-full bg-white p-2 pr-5 shadow-[0_2px_0_#17181C] sm:left-8">
            <Portrait compact className="h-14 w-14 overflow-hidden rounded-full" />
            <div className="leading-tight">
              <p className="text-[15px] font-semibold">Вадим Давыдов</p>
              <p className="text-[13px] text-muted">отвечаю на звонки сам</p>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  )
}
