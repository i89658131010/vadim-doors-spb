import { Columns2, DoorClosed, Hammer, KeyRound, PanelLeftOpen, SquareDashed, type LucideIcon } from 'lucide-react'
import { SectionHead, Wrap } from './ui'

const items: { icon: LucideIcon; title: string; text: string; tags: string; cls: string; wide?: boolean }[] = [
  {
    icon: DoorClosed,
    title: 'Обычные распашные двери',
    text: 'Самый частый заказ. Коробка по уровню, полотно, наличники и доборы. Дверь закрывается мягко и не открывается сама.',
    tags: 'эмаль · шпон · экошпон · массив',
    cls: 'bg-pine text-white [--ac:#FFC22E]',
    wide: true,
  },
  { icon: SquareDashed, title: 'Скрытые двери Invisible', text: 'Без наличников, в одной плоскости со стеной.', tags: 'под покраску и обои', cls: 'bg-sky text-white [--ac:#FFC22E]' },
  { icon: PanelLeftOpen, title: 'Раздвижные, купе, книжки', text: 'Когда распашной двери негде открыться.', tags: 'мягкий ход, доводчики', cls: 'bg-white text-ink [--ac:#E0451C]' },
  { icon: KeyRound, title: 'Сложная фурнитура', text: 'Скрытые петли, магнитные замки, автопороги по шаблону.', tags: 'без сколов эмали', cls: 'bg-oak text-white [--ac:#FFE7A3]' },
  { icon: Hammer, title: 'Демонтаж и проёмы', text: 'Сниму старую дверь, расширю или выровняю проём.', tags: 'включая старый фонд', cls: 'bg-white text-ink [--ac:#2D5BFF]' },
  {
    icon: Columns2,
    title: 'Двустворчатые двери и порталы',
    text: 'Широкие проёмы в гостиную, арки и порталы. Створки сходятся ровно по центру.',
    tags: 'порталы · арки · фрамуги',
    cls: 'bg-sun text-ink [--ac:#123C3A]',
    wide: true,
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-stone py-14 md:py-20">
      <Wrap>
        <SectionHead kicker="Услуги" title="Любые межкомнатные двери, от обычной до скрытой" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text, tags, wide, cls }) => (
            <article key={title} className={`flex flex-col rounded-3xl p-6 md:p-7 ${wide ? 'lg:col-span-2' : ''} ${cls}`}>
              <Icon strokeWidth={1.5} className="h-8 w-8 text-[var(--ac)]" />
              <h3 className="mt-6 text-xl font-semibold leading-tight tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed opacity-85">{text}</p>
              <p className="mt-auto pt-5 font-serif text-lg font-semibold italic text-[var(--ac)]">{tags}</p>
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  )
}
