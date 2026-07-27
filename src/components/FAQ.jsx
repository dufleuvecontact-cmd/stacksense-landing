import { useState, useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  { q:'I only coach a couple of clients — is this overkill?', a:'No — whether you run 3 clients or 300, roster and adherence tracking work the same. The protocol library and AI research tools are there when you need them, and invisible when you don\'t.' },
  { q:'Who\'s behind this?', a:'I\'m Jad. I started tracking my own supplements because I couldn\'t tell which of the eight I was taking actually did anything. Then I talked to around ten coaches and heard the same problem every time: clients say they\'re compliant, and there\'s no way to check. I\'m not a coach — I built the tool for the problem they described. StackSense is founder-built, and founding coaches go first when invites start.' },
  { q:'Is this medical advice?', a:'No. StackSense tracks and explains — it doesn\'t prescribe or replace your clinical judgment. It gives you your client\'s own data (adherence, and bloodwork once shared) so you can make better calls, not a diagnosis engine.' },
  { q:'What can I actually see about a client?', a:'Dose adherence on the protocols you assigned — that scope is granted when they accept your invite, because it\'s what coaching needs. Bloodwork only if they separately consent to it, and every lab read is logged. They can narrow the scope or disconnect you entirely from their own app at any time, and your access ends immediately.' },
  { q:'What does it cost?', a:'Solo is $79/mo for up to 20 clients, Pro is $149/mo for up to 50, and Studio is $249/mo for unlimited. Everything is included at every tier — no paid add-ons for nutrition, automation, or payments, which is where the general coaching platforms get you. The first 30 founding coaches lock $49/mo forever with Pro limits. Your clients never pay anything, and nothing is charged until the coach dashboard ships to you.' },
  { q:'What happens if I go over my client limit?', a:'Only new invites pause — every client you already have keeps working exactly as before, and nothing gets cut off. There\'s no metered overage and no surprise bill; you upgrade when you actually need seat 21 or 51. Downgrading later never revokes an existing client link either.' },
  { q:'When do beta invites go out?', a:'In small batches while we\'re in beta. Everyone on the waitlist hears from us before the public launch — joining now puts you ahead of everyone who waits.' },
]

function Item({ q, a, open, onClick, i }) {
  return (
    <div style={{ border:'1px solid var(--border)', borderRadius:12, overflow:'hidden', background: open?'#fff':'var(--bg)', transition:'background .2s' }}>
      <h3 style={{ margin:0 }}>
        <button onClick={onClick} className="faq-q" id={`faq-q-${i}`} aria-controls={`faq-a-${i}`} style={{ width:'100%',background:'none',border:'none',padding:'1.05rem 1.25rem',display:'flex',alignItems:'center',justifyContent:'space-between',gap:'1rem',cursor:'pointer',textAlign:'left',color:'var(--text)',fontFamily:'var(--font-sans)' }} aria-expanded={open}>
          <span style={{ fontSize:'.9rem',fontWeight:600,lineHeight:1.4 }}>{q}</span>
          <ChevronDown size={15} color="var(--text-3)" style={{ flexShrink:0,transform:open?'rotate(180deg)':'none',transition:'transform .22s ease' }}/>
        </button>
      </h3>
      {open && (
        <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} style={{ padding:'0 1.25rem 1.05rem',borderTop:'1px solid var(--border)',paddingTop:'.7rem' }}>
          <p className="body-text">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { ref.current.classList.add('in'); obs.disconnect() } }, { threshold: 0.1 })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="faq" className="section" style={{ background:'var(--bg)' }}>
      <div className="wrap-sm">
        <div className="sr" style={{ textAlign:'center', marginBottom:'2.5rem' }} ref={ref}>
          <p className="eyebrow" style={{ marginBottom:'.75rem' }}>FAQ</p>
          <h2 className="h2">Common questions</h2>
        </div>
        <div style={{ display:'flex',flexDirection:'column',gap:'.55rem' }}>
          {faqs.map((f,i) => <Item key={i} i={i} q={f.q} a={f.a} open={open===i} onClick={()=>setOpen(open===i?null:i)}/>)}
        </div>
      </div>
    </section>
  )
}
