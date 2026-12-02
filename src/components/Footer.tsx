import { SITE } from '../config'
import { Wrap } from './ui'

export function Footer({ onPolicy }: { onPolicy: (t: 'policy' | 'consent') => void }) {
  return (
    <footer className="bg-pine pb-28 pt-14 text-ivory/75 md:pb-14">
      <Wrap>
        <div className="grid gap-10 border-b border-ivory/15 pb-10 md:grid-cols-3">
          <div>
            <p className="text-[19px] font-bold tracking-[0.14em] text-ivory">ДАВЫДОВ</p>
            <p className="mt-1 text-sm">установка дверей · СПб и ЛО</p>
            <a href={SITE.phoneHref} className="mt-5 block text-lg tabular-nums text-ivory hover:text-[#C9A27E]">
              {SITE.phoneDisplay}
            </a>
          </div>
          <div className="text-sm leading-relaxed">
            <p className="text-ivory">{SITE.name}</p>
            <p>{SITE.legalStatus}</p>
            <p>{SITE.area}</p>
            <p>ИНН: {SITE.inn}</p>
          </div>
          <div className="grid content-start gap-2 text-sm">
            <button onClick={() => onPolicy('policy')} className="w-fit text-left underline decoration-ivory/30 underline-offset-4 hover:text-ivory">
              Политика конфиденциальности
            </button>
            <button onClick={() => onPolicy('consent')} className="w-fit text-left underline decoration-ivory/30 underline-offset-4 hover:text-ivory">
              Согласие на обработку персональных данных
            </button>
          </div>
        </div>
        <p className="mt-8 max-w-[90ch] text-[13px] leading-relaxed text-ivory/55">
          Информация на сайте носит исключительно информационный характер и ни при каких условиях не является публичной офертой, определяемой положениями статьи 437 ГК РФ.
        </p>
        <p className="mt-3 text-[13px] text-ivory/55">© {new Date().getFullYear()} {SITE.name}</p>
      </Wrap>
    </footer>
  )
}
