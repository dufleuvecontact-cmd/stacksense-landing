import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Live demo', href: '/#product' },
  { label: 'How it works', href: '/#how' },
  { label: 'Features', href: '/#features' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Investors', href: '/investors' },
]


export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(false)
  // Auto-hide is a hover affordance — on touch devices there is no hover to
  // bring the header back, so keep it permanently visible there.
  const canHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      {/* Hover Trigger Zone when scrolled and menu is closed */}
      {canHover && scrolled && !hovered && !open && (
        <div 
          onMouseEnter={() => setHovered(true)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: '16px',
            zIndex: 199,
            background: 'transparent'
          }}
        />
      )}

      <header
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHovered(false) }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
          transform: (canHover && scrolled && !hovered && !open) ? 'translateY(-100%)' : 'translateY(0)',
          transition: 'transform .3s cubic-bezier(0.16, 1, 0.3, 1), background .35s ease, border-color .35s ease, box-shadow .35s ease, backdrop-filter .35s ease',
          background: scrolled ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
          borderBottom: scrolled ? '1px solid rgba(0, 0, 0, 0.04)' : '1px solid transparent',
          backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
          boxShadow: scrolled ? '0 4px 30px rgba(0, 0, 0, 0.03)' : 'none',
        }}
      >
        <nav style={{
          maxWidth: 1160, margin: '0 auto', padding: '0 1.5rem',
          height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '.5rem', textDecoration: 'none', flexShrink: 0 }}>
            <img src="/logo.png" alt="StackSense" width={26} height={26} style={{ display: 'block', objectFit: 'contain' }} />
            <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text)', letterSpacing: '-.02em' }}>StackSense</span>
          </a>

          <ul id="nav-links" style={{ display: 'flex', gap: '.15rem', listStyle: 'none', alignItems: 'center' }}>
            {links.map(({ label, href }) => (
              <li key={href}>
                <a href={href} style={{
                  fontFamily: 'var(--font-sans)', fontSize: '.875rem', fontWeight: 500,
                  color: 'var(--text-2)', textDecoration: 'none', padding: '.4rem .8rem',
                  borderRadius: 8, transition: 'color .15s', display: 'block',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--teal)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}>{label}</a>
              </li>
            ))}
          </ul>

          <div id="nav-cta">
            <a href="/#waitlist" className="btn btn-teal" style={{ fontSize: '.82rem', padding: '.55rem 1.3rem' }}>
              Get early access
            </a>
          </div>

          <button onClick={() => setOpen(o => !o)} id="nav-toggle" style={{
            background: 'none', border: '1.5px solid var(--border)', color: 'var(--text-2)',
            borderRadius: 9, minWidth: 44, minHeight: 44, cursor: 'pointer',
            display: 'none', alignItems: 'center', justifyContent: 'center',
          }} aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X size={18}/> : <Menu size={18}/>}
          </button>
        </nav>

        {open && (
          <div id="mobile-menu" style={{
            background: 'rgba(245,247,246,.97)', borderBottom: '1px solid var(--border)',
            padding: '1rem 1.5rem 1.5rem',
            // Landscape phones: the panel can be taller than the viewport while
            // body scroll is locked — let the panel itself scroll.
            maxHeight: 'calc(100dvh - 64px)', overflowY: 'auto', WebkitOverflowScrolling: 'touch',
          }}>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '.1rem', marginBottom: '1rem' }}>
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} onClick={() => setOpen(false)} style={{
                    display: 'block', padding: '.8rem .5rem', fontSize: '.95rem',
                    color: 'var(--text-2)', textDecoration: 'none', fontWeight: 500,
                  }}>{label}</a>
                </li>
              ))}
            </ul>
            <a href="/#waitlist" className="btn btn-teal" onClick={() => setOpen(false)}
              style={{ width: '100%', justifyContent: 'center' }}>Get early access</a>
          </div>
        )}
      </header>

      <style>{`
        @media (max-width: 768px) {
          #nav-links, #nav-cta { display: none !important; }
          #nav-toggle { display: flex !important; }
        }
      `}</style>
    </>
  )
}
