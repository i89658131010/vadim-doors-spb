import { useState, type ReactNode } from 'react'
import { UserRound } from 'lucide-react'
import { asset } from '../config'

export function Wrap({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
}

export function SectionHead({ kicker, title, text }: { kicker: string; title: ReactNode; text?: ReactNode }) {
  return (
    <div className="mb-8 grid gap-4 md:mb-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
      <p className="h-fit w-fit self-start whitespace-nowrap rounded-full bg-ink px-3 py-1 text-sm font-medium text-sun">{kicker}</p>
      <div>
        <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.05] tracking-tightest text-ink">{title}</h2>
        {text && <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-muted">{text}</p>}
      </div>
    </div>
  )
}

export function Consent({
  id,
  checked,
  onChange,
  onPolicy,
}: {
  id: string
  checked: boolean
  onChange: (v: boolean) => void
  onPolicy: () => void
}) {
  return (
    <div className="flex items-start gap-3 text-sm leading-snug text-muted">
      <input
        id={id}
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-oak"
      />
      <label htmlFor={id} className="cursor-pointer">
        Я даю согласие на обработку моих персональных данных в соответствии с{' '}
        <button type="button" onClick={onPolicy} className="text-ink underline decoration-line underline-offset-4 hover:decoration-oak">
          Политикой конфиденциальности
        </button>
      </label>
    </div>
  )
}

// Фото Вадима: public/images/vadim-portrait.jpg. Если файла нет — аккуратная заглушка.
export function Portrait({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed)
    return (
      <div className={`flex flex-col items-center justify-center gap-2 bg-stone text-center text-muted ${className}`}>
        <UserRound strokeWidth={1.5} className={compact ? 'h-7 w-7' : 'h-14 w-14'} />
        {!compact && (
          <p className="max-w-[24ch] px-4 text-sm">
            Здесь будет фото Вадима.
            <br />
            Файл: public/images/vadim-portrait.jpg
          </p>
        )}
      </div>
    )
  return (
    <img
      src={asset('images/vadim-portrait.jpg')}
      alt="Вадим Давыдов, мастер по установке дверей"
      onError={() => setFailed(true)}
      className={`object-cover object-top ${className}`}
    />
  )
}

export const btn = {
  dark: 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-oak px-6 text-[15px] font-semibold text-white transition-colors hover:bg-oak-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-40',
  oak: 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-sun px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-[#F5B000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40',
  line: 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-ink px-6 text-[15px] font-medium text-ink transition-colors hover:bg-ink hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak',
}

export const inputCls =
  'w-full rounded-xl border-2 border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-oak focus:outline-none focus:ring-1 focus:ring-oak'
