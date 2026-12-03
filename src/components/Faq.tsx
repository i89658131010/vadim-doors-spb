import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { SectionHead, Wrap } from './ui'

// Ответы с пометкой (ПРИМЕР) — уточнить у Вадима.
const faq = [
  ['Выезжаете ли вы в Ленинградскую область и ближайшие пригороды (Мурино, Кудрово, Пушкин, Всеволожск)?', 'Да. Работаю по всему Петербургу и Ленобласти: Мурино, Кудрово, Девяткино, Пушкин, Всеволожск, Гатчина, Петергоф, Сертолово и дальше. За выезд за КАД небольшая доплата, она учтена в калькуляторе.'],
  ['Будет ли много пыли, если в квартире уже сделан чистовой ремонт?', 'Нет. Пилю и фрезерую с подключённым строительным пылесосом, пол и мебель закрываю плёнкой. После работы убираю за собой.'],
  ['У нас неровные стены и полы (например, в старом фонде). Сможете установить красиво?', 'Да, это частая задача. Завал стены компенсирую доборами переменной ширины, перепад пола подрезкой полотна, коробку выставляю по лазерному уровню. Дверь будет стоять ровно, даже если стена нет.'],
  ['Какая гарантия на работу?', 'Гарантия на монтаж 12 месяцев (ПРИМЕР — уточнить у Вадима). Если в этот срок дверь просела, начала тереть или замок перестал попадать, приеду и исправлю бесплатно.'],
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="scroll-mt-20 bg-stone py-14 md:py-20">
      <Wrap>
        <SectionHead kicker="Вопросы" title="Что обычно спрашивают перед заказом" />
        <div className="border-t-2 border-ink">
          {faq.map(([q, a], i) => (
            <div key={q} className="border-b border-line">
              <button
                id={`faq-${i}`}
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-5 text-left text-[17px] font-medium md:text-lg"
              >
                {q}
                <Plus strokeWidth={1.5} className={`mt-0.5 h-7 w-7 shrink-0 rounded-full bg-oak p-1 text-white transition-transform ${open === i ? 'rotate-45' : ''}`} />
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
