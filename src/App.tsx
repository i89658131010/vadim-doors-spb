import { useCallback, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { BeforeAfter } from './components/BeforeAfter'
import { Services } from './components/Services'
import { Prices } from './components/Prices'
import { About } from './components/About'
import { Faq } from './components/Faq'
import { Contacts } from './components/Contacts'
import { Footer } from './components/Footer'
import { CookieBanner, LeadModal, MobileBar, PolicyModal } from './components/Overlays'

export default function App() {
  const [lead, setLead] = useState<{ open: boolean; prefill: string }>({ open: false, prefill: '' })
  const [policy, setPolicy] = useState<{ open: boolean; tab: 'policy' | 'consent' }>({ open: false, tab: 'policy' })

  const openPolicy = useCallback((tab: 'policy' | 'consent' = 'policy') => setPolicy({ open: true, tab }), [])
  const closeLead = useCallback(() => setLead((l) => ({ ...l, open: false })), [])
  const closePolicy = useCallback(() => setPolicy((p) => ({ ...p, open: false })), [])
  const toPrices = () => document.getElementById('prices')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      <Header onLead={() => setLead({ open: true, prefill: '' })} />
      <main>
        <Hero onCalc={toPrices} />
        <BeforeAfter />
        <Services />
        <Prices onLead={() => setLead({ open: true, prefill: '' })} />
        <About />
        <Faq />
        <Contacts onPolicy={() => openPolicy()} />
      </main>
      <Footer onPolicy={openPolicy} />
      <MobileBar />
      <CookieBanner onPolicy={() => openPolicy()} />
      <LeadModal open={lead.open} prefill={lead.prefill} onClose={closeLead} onPolicy={() => openPolicy()} />
      <PolicyModal open={policy.open} tab={policy.tab} onTab={(tab) => setPolicy({ open: true, tab })} onClose={closePolicy} />
    </>
  )
}
