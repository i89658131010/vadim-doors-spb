import { Brush, Ruler, ShieldCheck, Sofa } from 'lucide-react'
import { Portrait, Wrap } from './ui'

const standard = [
  { icon: Sofa, title: 'Защита полов и мебели', text: 'Застилаю пол и закрываю мебель плёнкой до начала работ.' },
  { icon: Ruler, title: 'Точность врезки', text: 'Петли и замки врезаю фрезером по шаблонам, без сколов.' },
  { icon: Brush, title: 'Уборка за собой', text: 'Пилю с пылесосом, вывожу упаковку и обрезки.' },
  { icon: ShieldCheck, title: 'Честная гарантия', text: 'Если что-то разладилось по моей вине, приеду и исправлю бесплатно.' },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-y border-line bg-white py-16 md:py-24">
      <Wrap className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="relative">
          <div className="border border-line p-3">
            <Portrait className="aspect-[4/5] w-full" />
          </div>
          <p className="mt-4 font-serif text-xl italic text-oak">Давыдов Вадим Николаевич</p>
          <p className="text-sm text-muted">частный мастер, СПб и Ленобласть</p>
        </div>
        <div>
          <p className="mb-4 font-serif text-xl italic text-oak">О мастере</p>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.05] tracking-tightest">Я сам беру трубку и сам приезжаю на объект</h2>
          <div className="mt-6 grid max-w-[62ch] gap-4 text-[17px] leading-relaxed text-muted">
            <p>
              Меня зовут Вадим, двери ставлю больше 10 лет. Работаю один, без бригад и субподрядчиков: кто приехал на замер, тот и монтирует. Езжу по всему Петербургу и области, от Мурино и Кудрово до Пушкина и Гатчины.
            </p>
            <p>
              Инструмент профессиональный: фрезер для врезки, торцовочная пила для ровных запилов, строительный пылесос. Поэтому в квартире с чистовым ремонтом после меня остаётся порядок.
            </p>
            <p>
              Лишнего не навязываю. Если ещё не купили двери, помогу выбрать модель и фурнитуру под ваш проём, чтобы потом не переплачивать за переделки.
            </p>
          </div>
          <h3 className="mt-12 text-lg font-semibold">Мой стандарт работы</h3>
          <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2">
            {standard.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 bg-ivory p-5">
                <Icon strokeWidth={1.5} className="h-6 w-6 shrink-0 text-oak" />
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="mt-1 text-[15px] text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  )
}
