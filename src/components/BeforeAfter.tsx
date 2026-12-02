import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'
import { portfolio, type PortfolioCase } from '../data/portfolio'
import { asset } from '../config'
import { Scene } from './Scenes'
import { SectionHead, Wrap } from './ui'

function Layer({ c, state }: { c: PortfolioCase; state: 'before' | 'after' }) {
  const src = state === 'before' ? c.before : c.after
  if (src) return <img src={asset(src)} alt={`${c.title}: ${state === 'before' ? 'до' : 'после'}`} className="h-full w-full object-cover" draggable={false} />
  return <Scene kind={c.scene} state={state} />
}

function Compare({ c }: { c: PortfolioCase }) {
  const box = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)

  const moveTo = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect()
    if (!r) return
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }, [])

  const down = (e: PointerEvent) => {
    dragging.current = true
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    moveTo(e.clientX)
  }
  const move = (e: PointerEvent) => dragging.current && moveTo(e.clientX)
  const up = () => (dragging.current = false)
  const key = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5))
    if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5))
  }

  return (
    <div
      ref={box}
      className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden border border-line bg-stone"
      style={{ touchAction: 'pan-y' }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      <div className="absolute inset-0">
        <Layer c={c} state="before" />
      </div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <Layer c={c} state="after" />
      </div>
      <span className="absolute left-3 top-3 bg-ink/80 px-2.5 py-1 text-[13px] text-ivory">До<span className="hidden sm:inline"> · {c.beforeNote}</span></span>
      <span className="absolute right-3 top-3 bg-ivory/90 px-2.5 py-1 text-[13px] text-ink">После<span className="hidden sm:inline"> · {c.afterNote}</span></span>
      <div className="absolute inset-y-0 w-px bg-white shadow-[0_0_0_1px_rgba(26,25,24,0.25)]" style={{ left: `${pos}%` }}>
        <button
          type="button"
          role="slider"
          aria-label="Сравнение до и после"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={key}
          className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-oak"
        >
          <MoveHorizontal strokeWidth={1.5} className="h-5 w-5" />
        </button>
      </div>
      {!c.before && (
        <span className="absolute bottom-3 left-3 bg-white/90 px-2 py-1 text-[12px] text-muted">Схема вместо фото</span>
      )}
    </div>
  )
}

export function BeforeAfter() {
  const [i, setI] = useState(0)
  const c = portfolio[i]
  return (
    <section id="works" className="scroll-mt-20 py-16 md:py-24">
      <Wrap>
        <SectionHead
          kicker="Работы до и после"
          title="Потяните ползунок и сравните проём до и после монтажа"
          text="Четыре типовые задачи, с которыми ко мне обращаются в Петербурге и области. Под каждой: что было, сколько заняло и что именно сделано."
        />
        <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" role="tablist">
          {portfolio.map((p, k) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              className={`min-h-[44px] shrink-0 border px-4 text-[15px] transition-colors ${k === i ? 'border-pine bg-pine text-ivory' : 'border-line bg-white text-ink hover:border-ink'}`}
            >
              {p.tab}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={c.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12"
          >
            <Compare c={c} />
            <div>
              <h3 className="text-2xl font-semibold leading-tight tracking-tight">{c.title}</h3>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                <div className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                  <dt className="text-sm text-muted">Задача</dt>
                  <dd>{c.task}</dd>
                </div>
                <div className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                  <dt className="text-sm text-muted">Срок</dt>
                  <dd>{c.duration}</dd>
                </div>
                <div className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                  <dt className="text-sm text-muted">Что сделано</dt>
                  <dd>
                    <ul className="grid gap-2">
                      {c.done.map((d) => (
                        <li key={d} className="flex gap-3">
                          <span className="mt-[10px] h-px w-3 shrink-0 bg-oak" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </AnimatePresence>
      </Wrap>
    </section>
  )
}
