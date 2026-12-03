import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Consent, btn, inputCls } from './ui'
import { formatPhone, isPhoneComplete } from '../lib/phone'
import { sendLead } from '../lib/sendLead'
import { SITE } from '../config'

export function LeadForm({
  idPrefix,
  source,
  initialComment = '',
  onPolicy,
  submitLabel = 'Отправить заявку',
}: {
  idPrefix: string
  source: string
  initialComment?: string
  onPolicy: () => void
  submitLabel?: string
}) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [comment, setComment] = useState(initialComment)
  const [agree, setAgree] = useState(false)
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [demo, setDemo] = useState(false)
  const phoneOk = isPhoneComplete(phone)
  const canSend = agree && phoneOk && name.trim().length > 1 && state !== 'sending'

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!canSend) return
    setState('sending')
    try {
      const r = await sendLead({ name: name.trim(), phone, comment: comment.trim(), source })
      setDemo(r.demo)
      setState('done')
    } catch {
      setState('error')
    }
  }

  return (
    <AnimatePresence mode="wait">
      {state === 'done' ? (
        <motion.div
          key="ok"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-line bg-white p-6"
          role="status"
        >
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-mint text-white">
            <Check strokeWidth={1.5} />
          </div>
          <p className="text-xl font-semibold tracking-tight">Спасибо, {name.trim().split(' ')[0]}!</p>
          <p className="mt-2 text-muted">
            Перезвоню вам в рабочее время ({SITE.hours.toLowerCase()}). Если срочно, звоните сами: {SITE.phoneDisplay}.
          </p>
          {demo && (
            <p className="mt-4 border-t border-line pt-3 text-[13px] text-muted">
              Демо-версия сайта: отправка заявок ещё не подключена, данные никуда не ушли.
            </p>
          )}
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} className="grid gap-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm text-muted" htmlFor={`${idPrefix}-name`}>
              Имя
              <input id={`${idPrefix}-name`} className={inputCls} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" placeholder="Как к вам обращаться" />
            </label>
            <label className="grid gap-1.5 text-sm text-muted" htmlFor={`${idPrefix}-phone`}>
              Телефон
              <input
                id={`${idPrefix}-phone`}
                className={inputCls}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+7 (___) ___-__-__"
                value={phone}
                onFocus={() => !phone && setPhone('+7')}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
              />
            </label>
          </div>
          <label className="grid gap-1.5 text-sm text-muted" htmlFor={`${idPrefix}-comment`}>
            Комментарий, необязательно
            <textarea id={`${idPrefix}-comment`} rows={3} className={inputCls} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Сколько дверей, какие, район" />
          </label>
          <Consent id={`${idPrefix}-agree`} checked={agree} onChange={setAgree} onPolicy={onPolicy} />
          <button type="submit" disabled={!canSend} className={`${btn.dark} w-full sm:w-auto`}>
            {state === 'sending' ? 'Отправляю…' : submitLabel}
          </button>
          {state === 'error' && <p className="text-sm text-[#A3322A]">Не получилось отправить. Позвоните: {SITE.phoneDisplay}</p>}
        </motion.form>
      )}
    </AnimatePresence>
  )
}
