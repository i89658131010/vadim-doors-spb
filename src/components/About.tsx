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
    <section id="about" className="scroll-mt-20 bg-white py-14 md:py-20">
      <Wrap className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="relative">
          <div className="rounded-3xl bg-sun p-3">
            <Portrait className="aspect-[4/5] w-full overflow-hidden rounded-2xl" />
          </div>
          <p className="mt-4 font-serif text-xl font-semibold italic text-oak">Давыдов Вадим Николаевич</p>
          <p className="text-sm text-muted">частный мастер, СПб и Ленобласть</p>
        </div>
        <div>
          <p className="mb-4 w-fit rounded-full bg-ink px-3 py-1 text-sm font-medium text-sun">О мастере</p>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.05] tracking-tightest">Я сам беру трубку и сам приезжаю на объект</h2>
          <div className="mt-6 grid max-w-[62ch] gap-4 text-[17px] leading-relaxed text-muted">
            <p>
              Двери ставлю больше 10 лет. Работаю один, без бригад: кто приехал на замер, тот и монтирует. Езжу по всему Петербургу и области. Фрезер, торцовочная пила и строительный пылесос, поэтому после меня чисто.
            </p>
            <p>Лишнего не навязываю. Если двери ещё не куплены, помогу выбрать модель и фурнитуру под ваш проём.</p>
          </div>
          <h3 className="mt-10 text-lg font-semibold">Мой стандарт работы</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {standard.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 rounded-2xl bg-stone p-5">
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
