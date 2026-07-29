import { useEffect, useRef } from 'react'
import { LayoutGrid, Clock, Search, Activity, Lock } from 'lucide-react'

const features = [
  {
    icon: LayoutGrid, kicker: 'Standardization', title: 'Protocol Templates & One-Tap Assign',
    desc: 'Build a supplement, peptide, or cycle protocol once. Assign it to any client and it clones straight into their app — schedule, dosing, and reminders included, with zero setup on their end.',
    tags: ['Templates', 'Clone-on-assign', 'Reminders'],
    visual: 'protocol',
  },
  {
    icon: Search, kicker: 'Pharmacology', title: '478-Compound Library',
    desc: 'Dosing, forms, and half-life data already structured for supplements, peptides, and hormones. Every entry carries an evidence grade, so you can see how solid the data actually is before you build a protocol on it.',
    tags: ['Dosing', 'Half-lives', 'Interactions', 'Evidence-graded'],
    visual: 'library',
  },
  {
    icon: Clock, kicker: 'Accountability', title: 'Client Roster & Adherence',
    desc: 'See every client’s dose adherence at a glance, worst-first. They log taken, skipped, or snoozed doses in their own app — you see the roster, not a spreadsheet.',
    visual: 'roster',
  },
  {
    icon: Activity, kicker: 'Privacy', title: 'Consent-Gated Bloodwork',
    desc: 'See a client’s blood markers only once they’ve agreed to share them — and they can revoke it at any time. Nothing about their health surfaces on your side by default.',
    visual: 'bloodwork',
  },
]

/* Abstract UI sketches — pure CSS/divs, no screenshots to keep stale-proof */
function Visual({ kind }) {
  if (kind === 'protocol') {
    return (
      <div className="fv-card">
        {[['BPC-157', '8:00 AM'], ['CJC / Ipam', '9:30 PM'], ['Vitamin D3', '8:00 AM']].map(([name, time]) => (
          <div key={name} className="fv-row">
            <span className="fv-dot" />
            <div className="fv-lines">
              <div className="fv-bar" style={{ width: '52%' }}>{name}</div>
              <div className="fv-bar fv-bar-dim" style={{ width: '34%' }} />
            </div>
            <span className="fv-time font-data">{time}</span>
          </div>
        ))}
      </div>
    )
  }
  if (kind === 'library') {
    return (
      <div className="fv-card fv-grid">
        {[['Semax', 'A'], ['TB-500', 'B'], ['Selank', 'A'], ['GHK-Cu', 'B']].map(([name, grade]) => (
          <div key={name} className="fv-mini">
            <div className="fv-mini-head">
              <span className="fv-swatch" />
              <span className="fv-grade font-data">{grade}</span>
            </div>
            <div className="fv-bar" style={{ width: '70%' }}>{name}</div>
            <div className="fv-bar fv-bar-dim" style={{ width: '45%' }} />
          </div>
        ))}
      </div>
    )
  }
  if (kind === 'roster') {
    return (
      <div className="fv-card">
        {[54, 76, 92].map((pct, i) => (
          <div key={pct} className="fv-row">
            <span className="fv-avatar">{['MK', 'JT', 'AR'][i]}</span>
            <div className="fv-track"><div className="fv-fill" style={{ width: `${pct}%`, opacity: pct > 70 ? 1 : .55 }} /></div>
            <span className="fv-time font-data">{pct}%</span>
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className="fv-card fv-lock">
      <div className="fv-lock-ring"><Lock size={20} color="var(--teal)" strokeWidth={1.8} /></div>
      {[62, 78, 50].map(w => (
        <div key={w} className="fv-bar fv-bar-blur" style={{ width: `${w}%` }} />
      ))}
      <span className="pill pill-teal">Consent required</span>
    </div>
  )
}

export default function Features() {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) } })
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })
    ref.current.querySelectorAll('.sr,.sr-fade').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="features" ref={ref} className="section" style={{ background: '#fff', borderTop: '1px solid var(--border)' }}>
      <div className="wrap">
        <div className="sr" style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
          <p className="eyebrow" style={{ marginBottom: '.75rem' }}>Core features</p>
          <h2 className="h2" style={{ marginBottom: '1rem' }}>
            Everything you need to{' '}
            <span className="teal-text">run your roster</span>
          </h2>
          <p className="lead" style={{ maxWidth: 500, margin: '0 auto' }}>
            Assign protocols, track adherence, and see client data — without chasing updates.
          </p>
        </div>

        <div className="feat-rows">
          {features.map(f => (
            <div key={f.title} className="feat-row sr">
              <div className="feat-text">
                <p className="eyebrow" style={{ marginBottom: '.75rem' }}>{f.kicker}</p>
                <h3 className="h3" style={{ marginBottom: '.75rem' }}>{f.title}</h3>
                <p className="body-text" style={{ marginBottom: f.tags ? '1.25rem' : 0 }}>{f.desc}</p>
                {f.tags && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem' }}>
                    {f.tags.map(t => (
                      <span key={t} className="pill pill-teal" style={{ fontSize: '.7rem' }}>{t}</span>
                    ))}
                  </div>
                )}
              </div>
              <div className="feat-visual">
                <Visual kind={f.visual} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .feat-rows { display: flex; flex-direction: column; gap: 5rem; }
        .feat-row {
          display: grid;
          grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
          gap: 4rem;
          align-items: center;
        }
        .feat-row:nth-child(even) .feat-visual { order: -1; }

        .fv-card {
          background: var(--bg-band);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 2rem;
          display: flex; flex-direction: column; gap: 1rem;
          min-height: 240px; justify-content: center;
        }
        .fv-row { display: flex; align-items: center; gap: .9rem; }
        .fv-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--teal); flex-shrink: 0; }
        .fv-lines { flex: 1; display: flex; flex-direction: column; gap: .45rem; min-width: 0; }
        .fv-bar {
          background: #fff; border: 1px solid var(--border); border-radius: 4px;
          font-family: var(--font-mono); font-size: .68rem; color: var(--text-2);
          padding: .28rem .55rem; white-space: nowrap; overflow: hidden;
        }
        .fv-bar-dim { background: var(--bg-card-alt); border-color: transparent; height: 10px; padding: 0; }
        .fv-time { font-size: .68rem; color: var(--text-3); flex-shrink: 0; }
        .fv-grid { display: grid; grid-template-columns: 1fr 1fr; gap: .9rem; }
        .fv-mini { background: #fff; border: 1px solid var(--border); border-radius: 6px; padding: .9rem; display: flex; flex-direction: column; gap: .45rem; }
        .fv-mini .fv-bar { border: none; padding: .15rem 0; background: none; }
        .fv-mini-head { display: flex; justify-content: space-between; align-items: center; }
        .fv-swatch { width: 18px; height: 18px; border-radius: 5px; background: var(--teal-muted); border: 1px solid rgba(45,106,79,.2); }
        .fv-grade { font-size: .62rem; color: var(--teal-deep); background: var(--teal-muted); border-radius: 4px; padding: .1rem .35rem; }
        .fv-avatar {
          width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0;
          background: #fff; border: 1px solid var(--border);
          display: inline-flex; align-items: center; justify-content: center;
          font-family: var(--font-mono); font-size: .6rem; color: var(--text-2);
        }
        .fv-track { flex: 1; height: 8px; border-radius: 4px; background: var(--bg-card-alt); overflow: hidden; }
        .fv-fill { height: 100%; border-radius: 4px; background: var(--teal); }
        .fv-lock { align-items: center; text-align: center; }
        .fv-lock .fv-bar-blur { filter: blur(2.5px); opacity: .5; height: 12px; padding: 0; background: #fff; border-color: var(--border); }
        .fv-lock-ring {
          width: 52px; height: 52px; border-radius: 50%;
          background: var(--teal-muted); border: 1px solid rgba(45,106,79,.2);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: .25rem;
        }

        @media (max-width: 900px) {
          .feat-rows { gap: 3.5rem; }
          .feat-row { grid-template-columns: 1fr; gap: 1.75rem; }
          .feat-row:nth-child(even) .feat-visual { order: 0; }
          .fv-card { min-height: 0; padding: 1.5rem; }
        }
      `}</style>
    </section>
  )
}
