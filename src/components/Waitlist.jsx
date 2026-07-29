import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import WaitlistCapture from './WaitlistCapture'
import { store, JOINED_EVENT } from '../lib/waitlistShared'

export default function Waitlist() {
  const ref = useRef(null)
  // Coaches who already paid the (now-retired) $1 founding deposit keep their
  // confirmation — the solicitation is gone, the acknowledgement is not.
  const [founder, setFounder] = useState(() => store.founder)

  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) } })
    }, { threshold: 0.08 })
    ref.current.querySelectorAll('.sr,.sr-fade,.sr-left,.sr-right').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const onJoined = e => { if (e.detail?.founder) setFounder(true) }
    window.addEventListener(JOINED_EVENT, onJoined)
    return () => window.removeEventListener(JOINED_EVENT, onJoined)
  }, [])

  return (
    <section id="waitlist" ref={ref} className="section">
      <div className="wrap">
        {/* Dark forest CTA band (mockup treatment) */}
        <div className="wl-band sr">
          <p className="eyebrow-dark" style={{ marginBottom: '.9rem' }}>Founding coach access</p>
          <h2 className="h2 wl-band-h">
            Get in <span style={{ color: 'var(--teal-light)' }}>before launch.</span>
          </h2>
          <p className="lead wl-band-sub">
            StackSense is in early access. Joining the list is free, gets you invited before the public launch, and you can ignore every email we send. The first 30 coaches in lock $49/mo forever.
          </p>

          {founder && (
            <div className="wl-offer">
              <Check size={16} color="var(--teal-light)" strokeWidth={2.5} style={{ flexShrink: 0 }} />
              Your Founding Coach spot is locked in
            </div>
          )}

          <div className="wl-band-form">
            <WaitlistCapture variant="form" source="waitlist" />
          </div>
        </div>
      </div>
      <style>{`
        .wl-band {
          background: var(--teal-deep);
          border-radius: 12px;
          padding: 4rem 2rem;
          display: flex; flex-direction: column; align-items: center;
          text-align: center;
        }
        .wl-band-h { color: #fff; margin-bottom: 1rem; }
        .wl-band-sub { color: rgba(255,255,255,.75); max-width: 560px; margin-bottom: 1.75rem; }
        .wl-band-form { width: 100%; max-width: 480px; }
        .wl-offer {
          display: flex; align-items: center; gap: .5rem;
          background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16);
          border-radius: 8px; padding: .8rem 1.1rem; margin-bottom: 1.5rem;
          color: #fff; font-weight: 600; font-family: var(--font-sans); font-size: .9rem;
        }
        /* WaitlistCapture sits on dark here — recolor its chrome without touching it */
        .wl-band .wlc-btn { background: #fff; border-color: #fff; color: var(--teal-deep); }
        .wl-band .wlc-btn:hover { background: var(--bg); border-color: var(--bg); box-shadow: none; }
        .wl-band .wlc-consent .small { color: rgba(255,255,255,.7); }
        .wl-band .wlc-consent a { color: #a8e7c5 !important; }
        .wl-band .wlc-micro { color: rgba(255,255,255,.55); }
        .wl-band .wlc-error { color: #ffb4a9; }
        .wl-band .wlc-ref-toggle { color: #a8e7c5; }
        /* joined/success card on dark */
        .wl-band .h3 { color: #fff; }
        .wl-band .body-text { color: rgba(255,255,255,.75); }

        @media (max-width: 640px) {
          .wl-band { padding: 2.75rem 1.25rem; }
        }
      `}</style>
    </section>
  )
}
