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
    <section id="waitlist" ref={ref} className="section-band">
      <div className="wrap">
        <div className="wl-grid">
          {/* LEFT — waitlist pitch */}
          <div className="wl-pitch sr">
            <span className="pill pill-teal" style={{ marginBottom: '1.1rem' }}>Founding coach access</span>
            <h2 className="h2" style={{ marginBottom: '1rem' }}>
              Get in <span className="teal-text">before launch.</span>
            </h2>
            <p className="lead" style={{ marginBottom: '1.5rem' }}>
              StackSense is in early access. Joining the list is free, gets you invited before the public launch, and you can ignore every email we send. The first 10 coaches in lock $49/mo forever.
            </p>

            {founder && (
              <div className="wl-offer">
                <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', fontFamily: 'var(--font-sans)', fontWeight: 600, color: 'var(--teal-deep)' }}>
                  <Check size={16} color="var(--teal)" strokeWidth={2.5} style={{ flexShrink: 0 }} />
                  Your Founding Coach spot is locked in
                </div>
              </div>
            )}

            <ul className="wl-benefits">
              {[
                'First in line when beta invites go out',
                '$49/mo locked forever for the first 10 coaches',
                'Free to join — no card, no commitment',
              ].map(b => (
                <li key={b}><Check size={15} color="var(--teal)" strokeWidth={2.5} style={{ flexShrink: 0 }} /><span className="body-text">{b}</span></li>
              ))}
            </ul>
          </div>

          {/* RIGHT — free join form (one CTA: free) */}
          <div className="wl-form-col sr">
            <div className="card-flat form-container" style={{ padding: '2rem' }}>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.15rem', fontWeight: 700, marginBottom: '.35rem', color: 'var(--text)' }}>
                Get early access
              </h3>
              <p className="body-text" style={{ marginBottom: '1.25rem', color: 'var(--teal-deep)', fontWeight: 500 }}>
                Free to join — founding coaches get invited first.
              </p>
              <WaitlistCapture variant="form" source="waitlist" />
            </div>
            <p className="wl-reassure">Free to join. No card, no commitment — unsubscribe anytime.</p>
          </div>
        </div>
      </div>
      <style>{`
        .wl-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 3rem; align-items: center; }
        .wl-pitch { display: flex; flex-direction: column; align-items: flex-start; }
        .wl-offer { width: 100%; background: #fff; border: 1px solid var(--border); border-radius: 14px; padding: 1.25rem 1.4rem; margin-bottom: 1.5rem; box-shadow: var(--shadow-md); }
        .wl-benefits { list-style: none; display: flex; flex-direction: column; gap: .6rem; width: 100%; }
        .wl-benefits li { display: flex; align-items: center; gap: .55rem; }
        .wl-reassure { text-align: center; font-size: .78rem; color: var(--text-3); margin-top: 1rem; }
        @media (max-width: 860px) {
          .wl-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          /* mobile: form first, pitch second */
          .wl-form-col { order: -1; }
          .wl-pitch { align-items: center; text-align: center; }
          .wl-offer { max-width: 420px; margin-left: auto; margin-right: auto; }
          .wl-benefits { max-width: 380px; margin-left: auto; margin-right: auto; }
        }
      `}</style>
    </section>
  )
}
