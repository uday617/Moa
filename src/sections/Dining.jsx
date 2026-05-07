import { useScrollReveal } from '../hooks/useScrollReveal'
import { diningSpots } from '../data'

const diningStats = [
  { value: '50+',   label: 'Dining Concepts' },
  { value: '3hrs+', label: 'Avg. Dwell Time'  },
  { value: '40M',   label: 'Annual Diners'    },
  { value: '24/7',  label: 'Year-Round Draw'  },
]

export default function Dining() {
  const headerRef = useScrollReveal()
  const gridRef   = useScrollReveal()
  const statsRef  = useScrollReveal()
  const scrollTo  = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="dining" className="bg-[#111111] py-24 md:py-32 px-6 md:px-12">

      {/* Header */}
      <div ref={headerRef} className="sr max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div>
            <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-4 block">Dining & Lifestyle</span>
            <h2 className="font-serif font-light leading-tight tracking-tight text-white" style={{fontSize:'clamp(2.4rem,4.5vw,4rem)'}}>
              Food as a<br /><em className="text-gold italic">Lifestyle Draw.</em>
            </h2>
          </div>
          <div>
            <p className="text-sm font-light leading-relaxed text-white/65 mb-5">
              At MOA, dining isn't an afterthought — it's a primary destination driver. With 50+ concepts spanning every cuisine and price point, the F&B mix extends visit duration, increases spend, and turns single-visit shoppers into multi-visit loyalists.
            </p>
            <p className="text-sm font-light leading-relaxed text-white/65">
              From quick-service to full-service sit-down restaurants, every dining concept benefits from the sustained foot traffic of 40 million annual visitors.
            </p>
          </div>
        </div>
      </div>

      {/* Featured image */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="relative h-64 md:h-96 overflow-hidden">
          <img
            src="https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Dining at Mall of America"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 flex items-end p-8 md:p-12">
            <div>
              <p className="font-cond text-[10px] tracking-[0.2em] uppercase text-gold mb-2">F&B Opportunity</p>
              <h3 className="font-serif text-2xl md:text-3xl font-light text-white">50+ concepts. One captive audience.</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Dining grid */}
      <div ref={gridRef} className="sr max-w-7xl mx-auto mb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-[#252525]"
        style={{gap:'1px',background:'#252525'}}>
        {diningSpots.map((d, i) => (
          <div key={i} className="bg-[#111111] hover:bg-[#1a1a1a] p-7 transition-colors duration-300">
            <span className="font-cond text-[10px] font-semibold tracking-[0.15em] uppercase text-gold mb-3 block">{d.tag}</span>
            <h4 className="font-serif text-lg font-light text-white mb-3">{d.name}</h4>
            <p className="text-xs text-white/55 leading-relaxed">{d.desc}</p>
          </div>
        ))}
      </div>

      {/* Stats row */}
      <div ref={statsRef} className="sr max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 border border-[#252525]"
        style={{gap:'1px',background:'#252525'}}>
        {diningStats.map((s, i) => (
          <div key={i} className="bg-[#080808] p-8 text-center">
            <div className="font-serif text-3xl md:text-4xl font-light text-gold mb-2">{s.value}</div>
            <div className="font-cond text-[10px] tracking-[0.15em] uppercase text-white/50">{s.label}</div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="max-w-7xl mx-auto mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 px-8 py-8 border border-gold/20 bg-gold/5">
        <div>
          <h4 className="font-serif text-xl font-light text-white mb-1">F&B Leasing Opportunities</h4>
          <p className="text-sm text-white/55">Premium locations available across all dining zones.</p>
        </div>
        <button onClick={scrollTo}
          className="font-cond text-[11px] font-bold tracking-[0.15em] uppercase text-black bg-gold px-8 py-3.5 hover:bg-gold-light transition-colors duration-300 border-none cursor-pointer shrink-0">
          Inquire About F&B Space
        </button>
      </div>
    </section>
  )
}
