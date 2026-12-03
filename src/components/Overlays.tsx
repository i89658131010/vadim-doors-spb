import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Calculator, Phone, X } from 'lucide-react'
import { LeadForm } from './LeadForm'
import { PolicyText, ConsentText } from './Legal'
import { SITE } from '../config'
import { readStore, writeStore } from '../lib/storage'

export function Modal({ open, onClose, title, children, wide = false }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/50 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className={`max-h-[92svh] w-full overflow-y-auto rounded-t-3xl bg-ivory sm:rounded-3xl pb-[env(safe-area-inset-bottom)] ${wide ? 'sm:max-w-3xl' : 'sm:max-w-xl'}`}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-ivory/95 px-5 py-4 backdrop-blur-md sm:px-7">
              <p className="text-lg font-semibold tracking-tight">{title}</p>
              <button onClick={onClose} aria-label="Закрыть" className="flex h-11 w-11 items-center justify-center hover:bg-stone">
                <X strokeWidth={1.5} />
              </button>
            </div>
            <div className="px-5 py-6 sm:px-7">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function LeadModal({ open, onClose, prefill, onPolicy }: { open: boolean; onClose: () => void; prefill: string; onPolicy: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title={prefill ? 'Отправить расчёт Вадиму' : 'Вызвать на замер'}>
      <p className="mb-5 text-muted">Оставьте телефон, я перезвоню и уточню детали. Замер и консультация бесплатно (ПРИМЕР — уточнить у Вадима).</p>
      <LeadForm key={prefill + String(open)} idPrefix="modal" source={prefill ? 'calculator' : 'modal'} initialComment={prefill} onPolicy={onPolicy} />
    </Modal>
  )
}

export function PolicyModal({ open, tab, onTab, onClose }: { open: boolean; tab: 'policy' | 'consent'; onTab: (t: 'policy' | 'consent') => void; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="Персональные данные" wide>
      <div className="mb-6 flex gap-1 border-b border-line" role="tablist">
        {(
          [
            ['policy', 'Политика конфиденциальности'],
            ['consent', 'Согласие на обработку'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => onTab(id)}
            className={`-mb-px border-b-2 px-3 py-2.5 text-sm ${tab === id ? 'border-oak text-ink' : 'border-transparent text-muted hover:text-ink'}`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === 'policy' ? <PolicyText /> : <ConsentText />}
    </Modal>
  )
}

const COOKIE_KEY = 'cookie-choice'

export function CookieBanner({ onPolicy }: { onPolicy: () => void }) {
  const [show, setShow] = useState(() => !readStore(COOKIE_KEY))
  const choose = (v: 'accepted' | 'declined') => {
    writeStore(COOKIE_KEY, v)
    setShow(false)
  }
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          className="fixed inset-x-3 bottom-[calc(72px+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-2xl flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-line bg-white px-4 py-3 text-[13px] text-muted md:bottom-5"
        >
          <p className="min-w-[14rem] flex-1">
            Сайт использует cookie, чтобы запомнить ваш выбор.{' '}
            <button onClick={onPolicy} className="text-ink underline decoration-line underline-offset-4">
              Подробнее
            </button>
          </p>
          <div className="flex gap-2">
            <button onClick={() => choose('accepted')} className="min-h-[40px] rounded-full bg-ink px-4 text-sm text-sun hover:bg-pine">
              Принять
            </button>
            <button onClick={() => choose('declined')} className="min-h-[40px] rounded-full border border-line px-4 text-sm text-ink hover:bg-stone">
              Отклонить
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-line bg-line pb-[env(safe-area-inset-bottom)] md:hidden">
      <a href={SITE.phoneHref} className="flex min-h-[60px] items-center justify-center gap-2 bg-oak text-[15px] font-semibold text-white">
        <Phone strokeWidth={1.5} className="h-5 w-5" /> Позвонить
      </a>
      <a href="#calculator" className="flex min-h-[60px] items-center justify-center gap-2 bg-sun text-[15px] font-semibold text-ink">
        <Calculator strokeWidth={1.5} className="h-5 w-5" /> Рассчитать цену
      </a>
    </div>
  )
}
