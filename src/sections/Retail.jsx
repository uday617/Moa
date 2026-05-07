import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { tenants } from '../data'

const tabs = [
  { id: 'all',      label: 'All'      },
  { id: 'luxury',   label: 'Luxury'   },
  { id: 'flagship', label: 'Flagship' },
  { id: 'lifestyle',label: 'Lifestyle'},
  { id: 'popup',    label: 'Pop-Up'   },
]

const opportunities = [
  { title: 'Luxury Wing',          desc: 'A curated environment for premium brands. Elevated finishes, concierge services, and a clientele that expects the best.',       cta: 'Inquire About Luxury Space'  },
  { title: 'Flagship Opportunities',desc: 'Multi-level flagship formats with full brand expression — from window to ceiling, your story, your way.',                        cta: 'Explore Flagship Leasing'    },
  { title: 'Pop-Up & Flex Spaces', desc: 'Short-term, high-traffic locations perfect for product launches, limited collections, and brand testing.',                      cta: 'Book a Pop-Up Space'         },
]

export default function Retail() {
  const [activeTab, setActiveTab] = useState('all')
  const headerRef = useScrollReveal()
  const gridRef   = useScrollReveal()
  const oppRef    = useScrollReveal()

  const filtered = activeTab === 'all' ? tenants : tenants.filter(t => t.tab === activeTab)
  const scrollTo = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="retail" className="bg-[#1a1a1a] py-24 md:py-32 px-6 md:px-12">
      {/* Header */}
      <div ref={headerRef} className="sr text-center max-w-2xl mx-auto mb-10">
        <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-4 block">Retail</span>
        <h2 className="font-serif font-light leading-tight tracking-tight text-white mb-5" style={{fontSize:'clamp(2.4rem,4.5vw,4rem)'}}>
          The World's Brands.<br /><em className="text-gold italic">One Address.</em>
        </h2>
        <p className="text-sm font-light leading-relaxed text-white/65">
          500+ stores across every tier — from flagship luxury to mass market — serving a captive audience with purchasing power and time to spend.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-10">
        <div className="flex border border-[#252525] overflow-hidden">
          {tabs.map((t, i) => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`font-cond text-[11px] font-semibold tracking-[0.1em] uppercase px-5 py-3 transition-all duration-300 border-none cursor-pointer
                ${i < tabs.length - 1 ? 'border-r border-[#252525]' : ''}
                ${activeTab === t.id ? 'bg-gold text-black' : 'bg-transparent text-white/60 hover:text-white'}`}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tenant grid */}
      <div ref={gridRef} className="sr max-w-7xl mx-auto mb-16 border border-[#252525]"
        style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(130px,1fr))', gap:'1px', background:'#252525'}}>
        {filtered.map((t, i) => (
          <div key={i} className="bg-[#111111] hover:bg-[#1a1a1a] px-4 py-6 flex flex-col items-center gap-1.5 text-center transition-colors duration-300 cursor-default">
            <div className="w-1.5 h-1.5 rounded-full mb-1" style={{background:t.color}} />
            <span className="font-cond text-[13px] font-semibold tracking-wide text-white leading-tight">{t.name}</span>
            <span className="text-[10px] text-white/45 tracking-wider">{t.category}</span>
          </div>
        ))}
      </div>

      {/* Opportunity cards */}
      <div ref={oppRef} className="sr max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 border border-[#252525]"
        style={{gap:'1px', background:'#252525'}}>
        {opportunities.map((o, i) => (
          <div key={i} className="bg-[#111111] hover:bg-[#1a1a1a] p-8 md:p-10 transition-colors duration-300 group">
            <div className="w-8 h-px bg-gold mb-6" />
            <h3 className="font-serif text-xl md:text-2xl font-light text-gold mb-4">{o.title}</h3>
            <p className="text-sm text-white/60 leading-relaxed mb-6">{o.desc}</p>
            <button onClick={scrollTo}
              className="font-cond text-[11px] font-semibold tracking-[0.12em] uppercase text-gold border border-gold px-5 py-2.5 hover:bg-gold hover:text-black transition-all duration-300 bg-transparent cursor-pointer">
              {o.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
