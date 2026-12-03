import { Phone } from 'lucide-react'
import { SITE } from '../config'
import { btn } from './ui'

const nav = [
  ['#services', 'Услуги'],
  ['#works', 'До и После'],
  ['#calculator', 'Калькулятор'],
  ['#about', 'О мастере'],
  ['#faq', 'Вопросы'],
]

export function Header({ onLead }: { onLead: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-sun/85 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-page items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="leading-none">
          <span className="block text-[19px] font-bold tracking-[0.14em] text-ink">ДАВЫДОВ</span>
          <span className="mt-1 block text-[12px] text-ink/70">установка дверей · СПб и ЛО</span>
        </a>
        <nav className="hidden items-center gap-7 text-[15px] font-medium text-ink/75 lg:flex" aria-label="Разделы">
          {nav.map(([href, label]) => (
            <a key={href} href={href} className="transition-colors hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={SITE.phoneHref} className="hidden whitespace-nowrap text-[15px] font-medium tabular-nums text-ink hover:text-oak sm:block">
            {SITE.phoneDisplay}
          </a>
          <a href={SITE.phoneHref} aria-label="Позвонить" className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-sun sm:hidden">
            <Phone strokeWidth={1.5} className="h-5 w-5" />
          </a>
          <button onClick={onLead} className={`${btn.dark} hidden min-h-[44px] px-5 md:inline-flex`}>
            Вызвать на замер
          </button>
        </div>
      </div>
    </header>
  )
}
