import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { SectionHead, Wrap } from './ui'

// Ответы с пометкой (ПРИМЕР) — уточнить у Вадима.
const faq = [
  ['Выезжаете ли вы в Ленинградскую область и ближайшие пригороды (Мурино, Кудрово, Пушкин, Всеволожск)?', 'Да. Работаю по всему Петербургу и Ленобласти: Мурино, Кудрово, Девяткино, Пушкин, Всеволожск, Гатчина, Петергоф, Сертолово и дальше. За выезд за КАД небольшая доплата, она учтена в калькуляторе.'],
  ['Нужно ли покупать пену, саморезы и расходники заранее?', 'Нет. Пену, крепёж, клинья и прочие расходники привожу сами. От вас нужны двери, фурнитура и доступ к розетке.'],
  ['Будет ли много пыли, если в квартире уже сделан чистовой ремонт?', 'Нет. Пилю и фрезерую с подключённым строительным пылесосом, пол и мебель закрываю плёнкой. После работы убираю за собой.'],
  ['У нас неровные стены и полы (например, в старом фонде). Сможете установить красиво?', 'Да, это частая задача. Завал стены компенсирую доборами переменной ширины, перепад пола подрезкой полотна, коробку выставляю по лазерному уровню. Дверь будет стоять ровно, даже если стена нет.'],
  ['Сколько времени занимает установка 1–3 дверей?', 'Обычная распашная дверь с наличниками занимает 2–4 часа. Две-три двери ставлю за один день. Скрытые и раздвижные системы дольше, точный срок скажу по фото проёма (ПРИМЕР — уточнить у Вадима).'],
  ['Какая гарантия на работу?', 'Гарантия на монтаж 12 месяцев (ПРИМЕР — уточнить у Вадима). Если в этот срок дверь просела, начала тереть или замок перестал попадать, приеду и исправлю бесплатно.'],
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="scroll-mt-20 bg-stone py-16 md:py-24">
      <Wrap>
        <SectionHead kicker="Вопросы" title="Что обычно спрашивают перед заказом" />
        <div className="border-t border-ink/70">
          {faq.map(([q, a], i) => (
            <div key={q} className="border-b border-line">
              <button
                id={`faq-${i}`}
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-5 text-left text-[17px] font-medium md:text-lg"
              >
                {q}
                <Plus strokeWidth={1.5} className={`mt-1 h-5 w-5 shrink-0 text-oak transition-transform ${open === i ? 'rotate-45' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="max-w-[68ch] pb-6 leading-relaxed text-muted">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  )
}
