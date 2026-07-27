import { useEffect, useRef } from 'react'
import { Check, Star } from 'lucide-react'

// Tiers per PAYMENT_MODEL (July 27, 2026): flat monthly, stepped by active-client
// count. Hard caps, no metered overage. Founding is its own locked Price object.
// ponytail: prices live here as plain copy — editing a number is a one-line diff,
// so no config layer. Founding slot count is the one thing that goes stale; it's
// the `note` string below.
const tiers = [
  {
    name: 'Founding Partner',
    price: '$49',
    cap: 'Up to 50 clients',
    perClient: 'under $1 per client',
    note: 'First 30 coaches only · free until the dashboard ships',
    locked: true,
    features: [
      'Locked at $49/mo forever — never repriced',
      'Pro-tier client limits',
      'Weekly 20-min feedback call while we build',
      'Your requests shape what ships first',
    ],
  },
  {
    name: 'Solo',
    price: '$79',
    cap: 'Up to 20 clients',
    perClient: '$3.95 per client at cap',
    features: [
      'Full protocol library and templates',
      'Client roster with dose adherence',
      'AI research engine',
      'Consent-gated bloodwork',
    ],
  },
  {
    name: 'Pro',
    price: '$149',
    cap: 'Up to 50 clients',
    perClient: 'under $3 per client at cap',
    featured: true,
    features: [
      'Everything in Solo',
      'Room for a full roster',
      'Priority support',
      'Everything included — no add-ons',
    ],
  },
  {
    name: 'Studio',
    price: '$249',
    cap: 'Unlimited clients',
    perClient: 'fair-use policy applies',
    features: [
      'Everything in Pro',
      'Unlimited client seats',
      'Built for clinics and multi-coach teams',
      'Custom pricing above ~150 clients',
    ],
  },
]

export default function Pricing() {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) } })
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })
    ref.current.querySelectorAll('.sr,.sr-fade').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="pricing" ref={ref} className="section" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <div className="wrap">
        <div className="sr" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="eyebrow" style={{ marginBottom: '.75rem' }}>Pricing</p>
          <h2 className="h2" style={{ marginBottom: '1rem' }}>
            One flat price. <span className="teal-text">No add-on trap.</span>
          </h2>
          <p className="lead" style={{ maxWidth: 540, margin: '0 auto' }}>
            Pick a tier by how many clients you run. Everything is included at every tier — no paid extras for nutrition, automation, or payments. Your clients never pay anything.
          </p>
        </div>

        <div className="price-grid">
          {tiers.map(t => (
            <div
              key={t.name}
              className={`card price-card sr${t.featured ? ' price-featured' : ''}${t.locked ? ' price-locked' : ''}`}
            >
              {t.featured && (
                <span className="price-badge">
                  <Star size={11} strokeWidth={2.5} /> Most coaches
                </span>
              )}
              <h3 className="h3 price-name">{t.name}</h3>

              <div className="price-amount">
                <span className="price-num">{t.price}</span>
                <span className="price-per">/mo</span>
              </div>
              <div className="price-cap">{t.cap}</div>
              <div className="price-unit">{t.perClient}</div>

              {t.note && <div className="price-note">{t.note}</div>}

              <ul className="price-features">
                {t.features.map(f => (
                  <li key={f}>
                    <Check size={14} color="var(--teal)" strokeWidth={2.5} style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a href="#waitlist" className={`btn ${t.featured || t.locked ? 'btn-teal' : 'btn-outline'} price-cta`}>
                Join the waitlist
              </a>
            </div>
          ))}
        </div>

        <div className="sr-fade price-foot">
          <p className="small-text price-foot-line">
            <strong style={{ color: 'var(--text-2)' }}>Client app: free forever.</strong>{' '}
            Your clients log doses and bloodwork at no cost, on any device, with no app store.
          </p>
          <p className="small-text price-foot-line">
            Hit your client limit and only <em>new</em> invites pause — existing clients are never cut off. Monthly billing, cancel anytime. Nothing is charged until the coach dashboard ships to you.
          </p>
          <p className="small-text price-foot-line" style={{ color: 'var(--text-3)' }}>
            A coach charging $200/mo per client spends about 1.5% of that revenue on the tool that runs delivery.
          </p>
        </div>
      </div>

      <style>{`
        .price-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          align-items: start;
        }
        .price-card {
          display: flex;
          flex-direction: column;
          padding: 1.6rem 1.4rem;
          height: 100%;
          position: relative;
          cursor: default;
        }
        .price-featured {
          border-color: rgba(45,106,79,.35);
          box-shadow: var(--shadow-md);
          background: linear-gradient(135deg, #fff 0%, rgba(45,106,79,.05) 100%);
        }
        .price-locked {
          background: linear-gradient(135deg, #fff 0%, rgba(45,106,79,.03) 100%);
        }
        .price-badge {
          position: absolute;
          top: -10px; left: 1.4rem;
          display: inline-flex; align-items: center; gap: .25rem;
          background: var(--teal); color: #fff;
          font-family: var(--font-sans); font-size: .64rem; font-weight: 700;
          letter-spacing: .04em; text-transform: uppercase;
          padding: .25rem .55rem; border-radius: 6px;
        }
        .price-name { font-size: 1rem; margin-bottom: .6rem; }
        .price-amount { display: flex; align-items: baseline; gap: .2rem; }
        .price-num {
          font-family: var(--font-sans); font-size: 2rem; font-weight: 700;
          color: var(--text); letter-spacing: -.02em; line-height: 1;
        }
        .price-per { font-family: var(--font-sans); font-size: .85rem; color: var(--text-3); font-weight: 500; }
        .price-cap {
          font-family: var(--font-sans); font-size: .82rem; font-weight: 600;
          color: var(--text-2); margin-top: .5rem;
        }
        .price-unit {
          font-family: var(--font-sans); font-size: .72rem;
          color: var(--text-3); margin-top: .15rem;
        }
        .price-note {
          font-family: var(--font-sans); font-size: .7rem; line-height: 1.45;
          color: var(--teal-deep); font-weight: 600;
          background: var(--teal-muted); border: 1px solid rgba(45,106,79,.18);
          border-radius: 8px; padding: .45rem .6rem; margin-top: .8rem;
        }
        .price-features {
          list-style: none; display: flex; flex-direction: column; gap: .45rem;
          margin: 1.1rem 0 1.4rem;
        }
        .price-features li {
          display: flex; align-items: flex-start; gap: .45rem;
          font-family: var(--font-sans); font-size: .8rem;
          color: var(--text-2); line-height: 1.5;
        }
        .price-cta { margin-top: auto; width: 100%; justify-content: center; font-size: .84rem; }
        .price-foot { margin-top: 2.5rem; text-align: center; max-width: 620px; margin-left: auto; margin-right: auto; }
        .price-foot-line { margin-bottom: .6rem; }
        @media (max-width: 1000px) {
          .price-grid { grid-template-columns: repeat(2, 1fr); gap: 1.25rem 1rem; }
        }
        @media (max-width: 560px) {
          .price-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
