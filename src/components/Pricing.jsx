import { useEffect, useRef } from 'react'
import { Check, Star } from 'lucide-react'

// Tiers per PAYMENT_MODEL (July 27, 2026): flat monthly, stepped by active-client
// count. Hard caps, no metered overage. Founding is its own locked Price object.
// Every tier ships the identical feature set — the only variable is client count,
// so features are listed ONCE below the grid instead of per-card. Don't reintroduce
// per-tier feature lists; the whole pitch is that there is no feature ladder.
// ponytail: prices are plain copy — editing a number is a one-line diff, no config
// layer. The founding slot count is the string that goes stale; it's `note`.
const tiers = [
  {
    name: 'Founding Partner',
    price: '$49',
    cap: 'Up to 50 clients',
    perClient: 'under $1 per client',
    note: 'First 30 coaches only · free until the dashboard ships · locked at $49 forever',
    locked: true,
  },
  {
    name: 'Solo',
    price: '$79',
    cap: 'Up to 20 clients',
    perClient: '$3.95 per client at cap',
  },
  {
    name: 'Pro',
    price: '$149',
    cap: 'Up to 50 clients',
    perClient: 'under $3 per client at cap',
    featured: true,
  },
  {
    name: 'Studio',
    price: '$249',
    cap: 'Unlimited clients',
    perClient: 'fair-use policy applies',
  },
]

// Identical on every plan, including Founding.
const included = [
  'Protocol templates with one-tap assign',
  'Client roster with real dose adherence',
  '478-compound library with dosing and half-life data',
  'Interaction and redundancy flags',
  'Consent-gated bloodwork, revocable by the client',
  'Invite-by-link onboarding, no app store',
  'The client app, free for every client',
  'No paid add-ons — nothing is held back for a higher tier',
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
        <div className="sr" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <p className="eyebrow" style={{ marginBottom: '.75rem' }}>Pricing</p>
          <h2 className="h2" style={{ marginBottom: '1rem' }}>
            Every plan is the same. <span className="teal-text">You pay for client count.</span>
          </h2>
          <p className="lead" style={{ maxWidth: 540, margin: '0 auto' }}>
            No feature ladder, no add-ons, nothing locked behind a higher tier. Pick the plan that fits your roster size — that's the only difference. Your clients never pay anything.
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

              <a href="#waitlist" className={`btn ${t.featured || t.locked ? 'btn-teal' : 'btn-outline'} price-cta`}>
                Join the waitlist
              </a>
            </div>
          ))}
        </div>

        <div className="sr-fade price-included">
          <p className="price-included-head">Included on every plan</p>
          <ul className="price-included-list">
            {included.map(f => (
              <li key={f}>
                <Check size={14} color="var(--teal)" strokeWidth={2.5} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="sr-fade price-foot">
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
          align-items: stretch;
        }
        .price-card {
          display: flex;
          flex-direction: column;
          padding: 1.6rem 1.4rem;
          position: relative;
          cursor: default;
        }
        /* Featured tier = solid forest card, white text (mockup treatment) */
        .price-featured {
          background: var(--teal-deep);
          border-color: var(--teal-deep);
          box-shadow: var(--shadow-lg);
        }
        .price-featured .price-name,
        .price-featured .price-num { color: #fff; }
        .price-featured .price-cap { color: rgba(255,255,255,.85); }
        .price-featured .price-per,
        .price-featured .price-unit { color: rgba(255,255,255,.55); }
        .price-featured .price-cta {
          background: #fff; border-color: #fff; color: var(--teal-deep);
        }
        .price-featured .price-cta:hover {
          background: var(--bg); border-color: var(--bg); box-shadow: none;
        }
        .price-locked {
          background: linear-gradient(135deg, #fff 0%, rgba(45,106,79,.03) 100%);
        }
        .price-badge {
          position: absolute;
          top: -10px; left: 1.4rem;
          display: inline-flex; align-items: center; gap: .25rem;
          background: var(--teal-light); color: #08261a;
          font-family: var(--font-mono); font-size: .62rem; font-weight: 600;
          letter-spacing: .05em; text-transform: uppercase;
          padding: .25rem .55rem; border-radius: 9999px;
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
        /* auto keeps every CTA on the same baseline even though the Founding card
           carries an extra note block; the rule below guarantees a minimum gap
           regardless of which element ends up directly above the button */
        .price-cta { margin-top: auto; width: 100%; justify-content: center; font-size: .84rem; }
        .price-card > *:nth-last-child(2) { margin-bottom: 1.4rem; }
        .price-included {
          margin-top: 2.5rem;
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 1.75rem 2rem;
        }
        .price-included-head {
          font-family: var(--font-sans); font-size: .7rem; font-weight: 700;
          letter-spacing: .1em; text-transform: uppercase;
          color: var(--text-3); margin-bottom: 1.1rem; text-align: center;
        }
        .price-included-list {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: .6rem 2rem;
        }
        .price-included-list li {
          display: flex; align-items: flex-start; gap: .5rem;
          font-family: var(--font-sans); font-size: .84rem;
          color: var(--text-2); line-height: 1.5;
        }
        .price-foot { margin-top: 2rem; text-align: center; max-width: 620px; margin-left: auto; margin-right: auto; }
        .price-foot-line { margin-bottom: .6rem; }
        @media (max-width: 1000px) {
          .price-grid { grid-template-columns: repeat(2, 1fr); gap: 1.25rem 1rem; }
        }
        @media (max-width: 700px) {
          .price-included-list { grid-template-columns: 1fr; }
          .price-included { padding: 1.5rem 1.25rem; }
        }
        @media (max-width: 560px) {
          .price-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
