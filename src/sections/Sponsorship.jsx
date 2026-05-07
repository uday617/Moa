import { useScrollReveal } from '../hooks/useScrollReveal'
import { audienceData } from '../data'

const tiers = [
  { tier: 'Presenting', badge: '#c8a96e', perks: ['Category exclusivity', 'Naming rights to major venue', 'Digital + physical integration', 'Year-round activations', 'Co-branded campaigns', 'Priority event windows'], primary: true  },
  { tier: 'Premier',    badge: '#aaa',    perks: ['Seasonal exclusivity windows', 'Dedicated activation zones', 'In-mall digital signage', 'Event integration', 'Content creation rights'] },
  { tier: 'Select',     badge: '#6a5a4a', perks: ['Pop-up activation space', 'Digital placements', 'Event sponsorships', 'Social media co-promotion'] },
]

const activationZones = [
  { name: 'North Rotunda',   visitors: '18K/day', desc: 'Prime high-traffic center, all 4 levels visible.'  },
  { name: 'South Atrium',    visitors: '14K/day', desc: 'Luxury wing adjacent, premium demographic reach.'   },
  { name: 'East Court',      visitors: '12K/day', desc: 'Family-focused zone near Nickelodeon Universe.'     },
  { name: 'Digital Network', visitors: '40M/yr',  desc: '200+ screens across all mall levels and entrances.' },
]

export default function Sponsorship() {
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal()
  const zonesRef = useScrollReveal()
  const scrollTo = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="sponsorship" className="bg-[#080808] py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 mb-20">

        {/* Left */}
        <div ref={leftRef} className="sr">
          <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-4 block">Sponsorship</span>
          <h2 className="font-serif font-light leading-tight tracking-tight text-white mb-6" style={{fontSize:'clamp(2.4rem,4.5vw,4rem)'}}>
            Your Brand.<br /><em className="text-gold italic">Their Destination.</em>
          </h2>
          <p className="text-sm font-light leading-relaxed text-white/65 mb-8 max-w-md">
            Partner with MOA and your brand enters the daily lives of 40 million people annually — at a moment of maximum engagement, dwell time, and openness to discovery.
          </p>

          <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-5 block">Your Audience</span>
          <div className="space-y-4">
            {audienceData.map((a, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="font-cond text-xs text-white/55 w-32 shrink-0">{a.label}</span>
                <div className="flex-1 h-px bg-[#252525] relative">
                  <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-gold to-gold-light transition-all duration-1000"
                    style={{width:`${a.pct}%`}} />
                </div>
                <span className="font-cond text-xs text-gold w-8 text-right">{a.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — tier cards */}
        <div ref={rightRef} className="sr sr-d2 flex flex-col border border-[#252525]"
          style={{gap:'1px',background:'#252525'}}>
          {tiers.map((t, i) => (
            <div key={i} className="bg-[#111111] hover:bg-[#1a1a1a] p-7 md:p-8 relative transition-colors duration-300">
              <div className="flex items-start justify-between mb-5">
                <h3 className="font-serif text-xl font-light text-white">{t.tier} Partner</h3>
                <span className="font-cond text-[10px] font-bold tracking-[0.2em] uppercase px-2 py-1 border"
                  style={{color:t.badge, borderColor:`${t.badge}40`}}>{t.tier}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {t.perks.map((p, j) => (
                  <li key={j} className="flex items-start gap-3 text-xs text-white/60 leading-relaxed">
                    <span className="text-gold mt-px shrink-0">—</span>{p}
                  </li>
                ))}
              </ul>
              <button onClick={scrollTo}
                className={`font-cond text-[11px] font-bold tracking-[0.12em] uppercase px-6 py-2.5 transition-all duration-300 cursor-pointer border-none
                  ${t.primary ? 'bg-gold text-black hover:bg-gold-light' : 'bg-transparent text-gold border border-gold hover:bg-gold hover:text-black'}`}>
                Inquire
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Activation zones */}
      <div ref={zonesRef} className="sr max-w-7xl mx-auto">
        <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-6 block">Activation Zones</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#252525]"
          style={{gap:'1px',background:'#252525'}}>
          {activationZones.map((z, i) => (
            <div key={i} className="bg-[#111111] hover:bg-[#1a1a1a] p-6 transition-colors duration-300">
              <div className="font-serif text-2xl font-light text-gold mb-1">{z.visitors}</div>
              <h4 className="font-cond text-sm font-semibold tracking-wide text-white mb-3">{z.name}</h4>
              <p className="text-xs text-white/50 leading-relaxed">{z.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
