import { useScrollReveal } from '../hooks/useScrollReveal'

const leasingPaths = [
  {
    id: 'luxury',
    tag: 'Luxury & Flagship',
    title: 'Own the Premier Wing.',
    desc: 'A curated, invitation-led leasing process for brands that demand the best. Limited availability. Category exclusivity. Clientele that spends.',
    specs: [
      { label: 'Size Range',    value: '2,000 – 15,000 sqft' },
      { label: 'Term',          value: '5–10 year leases'     },
      { label: 'Traffic',       value: '18,000 visitors/day'  },
      { label: 'Demographics',  value: 'HHI $100K+ dominant'  },
    ],
    perks: ['Category exclusivity', 'Dedicated concierge lounge', 'Custom buildout support', 'Premium corner locations', 'Private styling suite eligibility'],
    cta: 'Inquire About Luxury Space',
    color: '#c8a96e',
    img: 'https://images.pexels.com/photos/1345562/pexels-photo-1345562.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'retail',
    tag: 'Standard Retail',
    title: 'Scale That No Single Store Can Match.',
    desc: 'Mid-tier and specialty retail opportunities with unrivaled foot traffic, a proven conversion environment, and flexible lease structures.',
    specs: [
      { label: 'Size Range', value: '500 – 5,000 sqft'   },
      { label: 'Term',       value: '3–7 year leases'     },
      { label: 'Traffic',    value: '40M visitors/year'   },
      { label: 'Mix',        value: '500+ co-tenants'     },
    ],
    perks: ['Flexible floorplans', 'Seasonal programming integration', 'Co-marketing opportunities', 'All levels available', 'Strong anchor adjacencies'],
    cta: 'Explore Retail Leasing',
    color: '#aaa',
    img: 'https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'fnb',
    tag: 'Food & Beverage',
    title: 'Feed the Destination.',
    desc: 'F&B is a primary visit driver at MOA — not a fallback. Join a dining ecosystem that keeps people on property longer and spending more.',
    specs: [
      { label: 'Size Range',    value: '300 – 8,000 sqft'    },
      { label: 'Dwell Time',    value: '3+ hour avg. visit'  },
      { label: 'Repeat Visits', value: 'High loyalty rate'   },
      { label: 'Formats',       value: 'QSR · Casual · Fine' },
    ],
    perks: ['Food court, street level & sit-down formats', 'Outdoor terrace options', 'Delivery infrastructure', 'Entertainment venue adjacency', 'Happy hour & event tie-ins'],
    cta: 'Inquire About F&B Space',
    color: '#e87a5a',
    img: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'popup',
    tag: 'Pop-Up & Flex',
    title: 'Test. Launch. Activate.',
    desc: 'Short-term, high-impact locations for product launches, brand campaigns, limited collections, and experiential retail concepts.',
    specs: [
      { label: 'Size Range', value: '200 – 2,000 sqft'   },
      { label: 'Term',       value: 'Weekly to 6-month'  },
      { label: 'Setup',      value: 'Turnkey available'  },
      { label: 'Locations',  value: 'High-traffic courts'},
    ],
    perks: ['No long-term commitment', 'Brand Lab creative studio access', 'Event tie-in windows', 'Digital signage inclusion', 'Same-day activation available'],
    cta: 'Book a Pop-Up Space',
    color: '#7a5ae8',
    img: 'https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
]

export default function Leasing() {
  const headerRef = useScrollReveal()
  const scrollTo  = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="leasing" className="bg-[#080808] py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div ref={headerRef} className="sr text-center max-w-2xl mx-auto mb-20">
          <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-4 block">Leasing</span>
          <h2 className="font-serif font-light leading-tight tracking-tight text-white mb-5" style={{fontSize:'clamp(2.4rem,4.5vw,4rem)'}}>
            Find Your<br /><em className="text-gold italic">Perfect Space.</em>
          </h2>
          <p className="text-sm font-light leading-relaxed text-white/65">
            Every brand is different. Every space at MOA is built for a different opportunity. Choose the path that fits your strategy — then let's talk.
          </p>
        </div>

        {/* Leasing path cards */}
        <div className="space-y-px bg-[#252525] border border-[#252525]">
          {leasingPaths.map((path, i) => {
            const cardRef = useScrollReveal()
            return (
              <div key={path.id} ref={cardRef} className="sr bg-[#080808] hover:bg-[#0f0f0f] transition-colors duration-300 grid grid-cols-1 lg:grid-cols-[1fr_1.5fr_1fr] gap-0">
                {/* Image */}
                <div className="relative h-48 lg:h-auto overflow-hidden">
                  <img src={path.img} alt={path.tag} loading="lazy" className="w-full h-full object-cover opacity-70" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#080808] hidden lg:block" />
                  <span className="absolute top-4 left-4 font-cond text-[10px] font-bold tracking-[0.2em] uppercase px-2 py-1 border"
                    style={{color:path.color, borderColor:`${path.color}40`}}>{path.tag}</span>
                </div>

                {/* Copy */}
                <div className="p-8 md:p-10 border-l border-[#252525]">
                  <h3 className="font-serif text-2xl font-light text-white mb-3">{path.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed mb-6">{path.desc}</p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {path.specs.map((s, j) => (
                      <div key={j} className="border border-[#252525] px-3 py-2">
                        <div className="font-cond text-[9px] tracking-[0.15em] uppercase text-white/35 mb-0.5">{s.label}</div>
                        <div className="font-cond text-xs font-semibold text-white">{s.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Perks + CTA */}
                <div className="p-8 md:p-10 border-l border-[#252525] flex flex-col justify-between">
                  <ul className="space-y-2 mb-8">
                    {path.perks.map((p, j) => (
                      <li key={j} className="flex items-start gap-3 text-xs text-white/60 leading-relaxed">
                        <span className="mt-px shrink-0" style={{color:path.color}}>—</span>{p}
                      </li>
                    ))}
                  </ul>
                  <button onClick={scrollTo}
                    className="font-cond text-[11px] font-bold tracking-[0.12em] uppercase px-6 py-3 transition-all duration-300 cursor-pointer border w-full"
                    style={{color:path.color, borderColor:`${path.color}50`}}
                    onMouseEnter={e => { e.currentTarget.style.background = path.color; e.currentTarget.style.color = '#080808' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = path.color }}>
                    {path.cta}
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-sm text-white/50 mb-6">Not sure which path is right for you? Let's figure it out together.</p>
          <button onClick={scrollTo}
            className="font-cond text-xs font-bold tracking-[0.18em] uppercase text-black bg-gold px-10 py-4 hover:bg-gold-light transition-colors duration-300 border-none cursor-pointer">
            Start a Leasing Conversation
          </button>
        </div>
      </div>
    </section>
  )
}
