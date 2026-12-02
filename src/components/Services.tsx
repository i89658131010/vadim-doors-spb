import { Columns2, DoorClosed, Hammer, KeyRound, PanelLeftOpen, SquareDashed, type LucideIcon } from 'lucide-react'
import { SectionHead, Wrap } from './ui'

const items: { icon: LucideIcon; title: string; text: string; tags: string; wide?: boolean; dark?: boolean }[] = [
  {
    icon: DoorClosed,
    title: 'Обычные распашные двери',
    text: 'Самый частый заказ. Соберу коробку, выставлю по уровню, повешу полотно, поставлю наличники и доборы. Дверь закрывается мягко и не открывается сама.',
    tags: 'эмаль · шпон · экошпон · массив',
    wide: true,
    dark: true,
  },
  { icon: SquareDashed, title: 'Скрытые двери Invisible', text: 'Дверь без наличников в одной плоскости со стеной. Под покраску, обои или панели.', tags: 'алюминиевый короб, скрытые петли' },
  { icon: PanelLeftOpen, title: 'Раздвижные, купе и книжки', text: 'Когда распашной двери негде открыться. Пенал в стене, купе по стене или складная книжка.', tags: 'доводчики, мягкий ход' },
  { icon: KeyRound, title: 'Сложная фурнитура', text: 'Врезка скрытых петель, магнитных замков и автопорогов по шаблону, без сколов эмали.', tags: 'фрезер, шаблоны' },
  { icon: Hammer, title: 'Демонтаж и подготовка проёма', text: 'Аккуратно сниму старую дверь, расширю или выровняю проём. В старом фонде без вреда для лепнины.', tags: 'включая старый фонд' },
  {
    icon: Columns2,
    title: 'Двустворчатые двери и порталы',
    text: 'Широкие проёмы в гостиную, оформление арок и порталов. Створки сходятся ровно по центру с одинаковым зазором сверху донизу.',
    tags: 'порталы · арки · фрамуги',
    wide: true,
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-stone py-16 md:py-24">
      <Wrap>
        <SectionHead kicker="Услуги" title="Ставлю любые межкомнатные двери, от обычной распашной до скрытой" text="Если не знаете, как называется ваш вариант, пришлите фото проёма в Telegram. Подскажу, что подойдёт, ещё до покупки двери." />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text, tags, wide, dark }) => (
            <article key={title} className={`flex flex-col p-6 md:p-8 ${wide ? 'lg:col-span-2' : ''} ${dark ? 'bg-pine text-ivory' : 'bg-ivory'}`}>
              <Icon strokeWidth={1.5} className={`h-7 w-7 ${dark ? 'text-[#C9A27E]' : 'text-oak'}`} />
              <h3 className="mt-8 text-xl font-semibold leading-tight tracking-tight">{title}</h3>
              <p className={`mt-3 leading-relaxed ${dark ? 'text-ivory/75' : 'text-muted'}`}>{text}</p>
              <p className={`mt-auto pt-6 font-serif text-lg italic ${dark ? 'text-[#C9A27E]' : 'text-oak'}`}>{tags}</p>
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  )
}
