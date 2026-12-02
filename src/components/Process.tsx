import { SectionHead, Wrap } from './ui'

const steps = [
  ['01', 'Консультация', 'Звоните или пришлите фото проёма в Telegram. Подскажу по двери и фурнитуре.'],
  ['02', 'Дата и смета', 'Согласуем день и точную стоимость. Цена после этого не растёт.'],
  ['03', 'Монтаж без пыли', 'Приезжаю со своим инструментом и пылесосом, защищаю пол и мебель.'],
  ['04', 'Приёмка и оплата', 'Проверяете каждую дверь. Оплата по факту, когда всё устраивает.'],
]

export function Process() {
  return (
    <section className="py-16 md:py-24">
      <Wrap>
        <SectionHead kicker="Как работаю" title="Четыре шага от звонка до готовых дверей" />
        <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-px bg-line md:block" />
          {steps.map(([n, t, d]) => (
            <li key={n} className="relative grid grid-cols-[56px_minmax(0,1fr)] gap-4 md:block">
              <span className="relative z-10 flex h-11 w-11 items-center justify-center border border-ink bg-ivory font-serif text-xl italic">{n}</span>
              <div className="md:mt-6">
                <p className="text-lg font-semibold">{t}</p>
                <p className="mt-2 text-muted">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  )
}
