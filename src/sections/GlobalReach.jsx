import { useScrollReveal } from '../hooks/useScrollReveal'

const markets = [
  { name: 'North America', flag: '🇺🇸', visitors: '34M+', desc: 'Midwest anchor drawing visitors from all 50 states. Top domestic tourism destination.' },
  { name: 'Europe', flag: '🇬🇧', visitors: '1.2M', desc: 'International shoppers seeking tax-free luxury and flagship brand experiences.' },
  { name: 'Middle East', flag: '🇦🇪', visitors: '600K', desc: 'High-net-worth visitors drawn to luxury wing, premium F&B, and entertainment.' },
  { name: 'Asia Pacific', flag: '🌏', visitors: '900K', desc: 'Growing tourism segment with strong affinity for US premium retail and experiences.' },
  { name: 'Latin America', flag: '🌎', visitors: '1.8M', desc: 'Cross-border shoppers representing consistent year-round luxury and lifestyle spend.' },
]

const reachStats = [
  { value: '6M+', label: 'International Visitors/yr' },
  { value: '40%', label: 'Visitors Travel 150+ Miles' },
  { value: '3hrs+', label: 'Avg. Dwell Time' },
  { value: '$2.1B', label: 'Annual Consumer Spend' },
]

export default function GlobalReach() {
  const headerRef = useScrollReveal()
  const gridRef   = useScrollReveal()
  const statsRef  = useScrollReveal()

  return (
    <section id="global" className="bg-black py-24 md:py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">

        <div ref={headerRef} className="sr text-center max-w-2xl mx-auto mb-16">
          <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-4 block">Global Audience</span>
          <h2 className="font-serif font-light leading-tight tracking-tight text-white mb-5" style={{fontSize:'clamp(2.4rem,4.5vw,4rem)'}}>
            A Platform For<br /><em className="text-gold italic">Global Visibility.</em>
          </h2>
          <p className="text-sm font-light leading-relaxed text-white/65">
            MOA draws visitors from over 100 countries annually. For global brands, this is not a regional mall — it is a US flagship location with international audience reach built in.
          </p>
        </div>

        <div ref={gridRef} className="sr grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#252525] mb-12" style={{gap:'1px', background:'#252525'}}>
          {markets.map((m, i) => (
            <div key={i} className="bg-[#080808] hover:bg-[#111111] p-7 transition-colors duration-300 group">
              <div className="text-2xl mb-3">{m.flag}</div>
              <h3 className="font-cond text-sm font-semibold tracking-wide text-white mb-1">{m.name}</h3>
              <div className="font-serif text-xl font-light text-gold mb-3">{m.visitors}</div>
              <p className="text-xs text-white/50 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>

        <div ref={statsRef} className="sr grid grid-cols-2 lg:grid-cols-4 border border-[#252525]" style={{gap:'1px', background:'#252525'}}>
          {reachStats.map((s, i) => (
            <div key={i} className="bg-[#080808] p-8 text-center">
              <div className="font-serif text-3xl md:text-4xl font-light text-gold mb-2">{s.value}</div>
              <div className="font-cond text-[10px] tracking-[0.15em] uppercase text-white/50">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
