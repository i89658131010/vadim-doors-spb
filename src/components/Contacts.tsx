import { Clock, MapPin, Phone, Send } from 'lucide-react'
import { SITE, telegramHref, whatsappHref } from '../config'
import { LeadForm } from './LeadForm'
import { Wrap, btn } from './ui'

export function Contacts({ onPolicy }: { onPolicy: () => void }) {
  return (
    <section id="contacts" className="scroll-mt-20 py-16 md:py-24">
      <Wrap className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p className="mb-4 font-serif text-xl italic text-oak">Контакты</p>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.05] tracking-tightest">Позвоните или оставьте номер, перезвоню сам</h2>
          <a href={SITE.phoneHref} className="mt-8 block text-[clamp(1.7rem,3.6vw,2.5rem)] font-semibold tabular-nums tracking-tight hover:text-oak">
            {SITE.phoneDisplay}
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={SITE.phoneHref} className={btn.dark}>
              <Phone strokeWidth={1.5} className="h-[18px] w-[18px]" /> Позвонить
            </a>
            <a href={telegramHref} target="_blank" rel="noopener" className={btn.line}>
              <Send strokeWidth={1.5} className="h-[18px] w-[18px]" /> Написать в Telegram
            </a>
            {/* WhatsApp опционален: включается в src/config.ts (whatsappEnabled) */}
            {SITE.whatsappEnabled && (
              <a href={whatsappHref} target="_blank" rel="noopener" className={btn.line}>
                WhatsApp
              </a>
            )}
          </div>
          <ul className="mt-10 grid gap-4 border-t border-line pt-6 text-muted">
            <li className="flex gap-3">
              <MapPin strokeWidth={1.5} className="h-5 w-5 shrink-0 text-oak" /> {SITE.area}
            </li>
            <li className="flex gap-3">
              <Clock strokeWidth={1.5} className="h-5 w-5 shrink-0 text-oak" /> {SITE.hours}
            </li>
          </ul>
        </div>
        <div className="border border-line bg-white p-5 sm:p-8">
          <p className="mb-6 text-xl font-semibold tracking-tight">Заявка на замер или консультацию</p>
          <LeadForm idPrefix="contacts" source="contacts" onPolicy={onPolicy} />
        </div>
      </Wrap>
    </section>
  )
}
