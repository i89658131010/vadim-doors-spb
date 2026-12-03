import { Portrait, Wrap } from './ui'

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
        </div>
      </Wrap>
    </section>
  )
}
