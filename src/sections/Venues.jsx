import { useScrollReveal } from '../hooks/useScrollReveal'
import { motion } from 'framer-motion'

const venues = [
  {
    name: 'Rotunda Stage',
    tag: 'Signature Venue',
    cap: '2,500',
    sqft: '12,000',
    desc: 'The beating heart of MOA. Four levels of sightlines converge on this iconic stage — the most visible activation point in the property. Every visitor passes through.',
    uses: ['Celebrity appearances', 'Brand activations', 'Fashion shows', 'Product launches', 'Live performances'],
    img: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: true,
  },
  {
    name: 'Performing Arts Center',
    tag: 'Headline Venue',
    cap: '5,000',
    sqft: '28,000',
    desc: 'State-of-the-art staging with full production infrastructure — lighting rigs, broadcast-ready feeds, and backstage facilities built for major acts and productions.',
    uses: ['Concerts & live music', 'Comedy shows', 'Theatrical productions', 'Award ceremonies', 'Broadcast events'],
    img: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: false,
  },
  {
    name: 'Exposition Hall',
    tag: 'Convention Scale',
    cap: '15,000',
    sqft: '85,000',
    desc: 'Convention-grade infrastructure for the largest corporate and public-facing events. Column-free floor plan, loading docks, and full AV grid — move-in ready.',
    uses: ['Trade shows & expos', 'Corporate conferences', 'Consumer fan events', 'Multi-brand activations', 'Government & civic events'],
    img: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: false,
  },
  {
    name: 'Outdoor Plaza',
    tag: 'Seasonal Venue',
    cap: '10,000+',
    sqft: 'Open Air',
    desc: 'Expansive outdoor programming space activated spring through fall. Ideal for festivals, outdoor concerts, food & beverage events, and large-scale brand stunts.',
    uses: ['Outdoor concerts & festivals', 'Seasonal markets', 'Food & drink events', 'Brand stunts & PR moments', 'Charity & community events'],
    img: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: false,
  },
]

const specs = [
  { label: 'Total Event Space',   value: '125,000+ sqft' },
  { label: 'Events Per Year',     value: '400+'          },
  { label: 'Combined Capacity',   value: '32,500'        },
  { label: 'Production Staff',    value: 'Full in-house' },
]

export default function Venues() {
  const headerRef = useScrollReveal()
  const specsRef  = useScrollReveal()
  const gridRef   = useScrollReveal()
  const scrollTo  = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="venues" className="bg-[#111111] py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">

        <div ref={headerRef} className="sr mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div>
              <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-4 block">Venue Guide</span>
              <h2 className="font-serif font-light leading-tight tracking-tight text-white" style={{fontSize:'clamp(2.4rem,4.5vw,4rem)'}}>
                Every Scale.<br /><em className="text-gold italic">Every Format.</em>
              </h2>
            </div>
            <div>
              <p className="text-sm font-light leading-relaxed text-white/65 mb-5">
                Four distinct venues. One destination. Whether planning an intimate brand activation or a 15,000-person trade show, MOA has the infrastructure, the audience, and the reach.
              </p>
              <button onClick={scrollTo}
                className="font-cond text-[11px] font-bold tracking-[0.12em] uppercase text-gold border border-gold/40 px-6 py-2.5 hover:bg-gold hover:text-black transition-all duration-300 bg-transparent cursor-pointer">
                Request Venue Package
              </button>
            </div>
          </div>
        </div>

        <div ref={specsRef} className="sr grid grid-cols-2 lg:grid-cols-4 border border-[#252525] mb-16" style={{gap:'1px',background:'#252525'}}>
          {specs.map((s, i) => (
            <div key={i} className="bg-[#080808] p-6 text-center">
              <div className="font-serif text-2xl md:text-3xl font-light text-gold mb-1">{s.value}</div>
              <div className="font-cond text-[10px] tracking-[0.15em] uppercase text-white/45">{s.label}</div>
            </div>
          ))}
        </div>

        <div ref={gridRef} className="sr space-y-px bg-[#252525] border border-[#252525]">
          {venues.map((v, i) => (
            <motion.div key={v.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-[#111111] hover:bg-[#161616] transition-colors duration-300 grid grid-cols-1 lg:grid-cols-[320px_1fr_240px]"
            >
              <div className="relative h-52 lg:h-auto overflow-hidden">
                <img src={v.img} alt={v.name} loading="lazy" className="w-full h-full object-cover opacity-75" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#111111] hidden lg:block" />
                {v.featured && (
                  <div className="absolute top-4 left-4 font-cond text-[9px] font-bold tracking-[0.2em] uppercase text-black bg-gold px-2 py-1">Signature</div>
                )}
              </div>

              <div className="p-8 md:p-10 border-l border-[#252525]">
                <div className="flex items-start justify-between gap-4 mb-4 flex-wrap">
                  <div>
                    <span className="font-cond text-[10px] font-semibold tracking-[0.2em] uppercase text-gold block mb-2">{v.tag}</span>
                    <h3 className="font-serif text-2xl font-light text-white">{v.name}</h3>
                  </div>
                  <div className="flex gap-3 shrink-0">
                    <div className="border border-[#252525] px-3 py-2 text-center">
                      <div className="font-cond text-[9px] uppercase text-white/35 tracking-wider">Cap.</div>
                      <div className="font-cond text-sm font-semibold text-gold">{v.cap}</div>
                    </div>
                    <div className="border border-[#252525] px-3 py-2 text-center">
                      <div className="font-cond text-[9px] uppercase text-white/35 tracking-wider">sq ft</div>
                      <div className="font-cond text-sm font-semibold text-gold">{v.sqft}</div>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-white/60 leading-relaxed">{v.desc}</p>
              </div>

              <div className="p-8 border-l border-[#252525] flex flex-col justify-between">
                <div>
                  <span className="font-cond text-[10px] tracking-[0.15em] uppercase text-white/35 block mb-3">Best For</span>
                  <ul className="space-y-2">
                    {v.uses.map((u, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-white/55">
                        <span className="text-gold mt-px shrink-0">—</span>{u}
                      </li>
                    ))}
                  </ul>
                </div>
                <button onClick={scrollTo}
                  className="mt-6 font-cond text-[11px] font-bold tracking-[0.12em] uppercase text-gold border border-gold/35 px-5 py-2.5 hover:bg-gold hover:text-black transition-all duration-300 bg-transparent cursor-pointer w-full">
                  Inquire
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 px-8 py-8 border border-gold/20 bg-gold/5">
          <div>
            <h4 className="font-serif text-xl font-light text-white mb-1">Ready to Bring Your Event to MOA?</h4>
            <p className="text-sm text-white/55">Our events team is ready to walk you through availability and production details.</p>
          </div>
          <button onClick={scrollTo}
            className="font-cond text-[11px] font-bold tracking-[0.15em] uppercase text-black bg-gold px-8 py-3.5 hover:bg-gold-light transition-colors duration-300 border-none cursor-pointer shrink-0">
            Book a Venue
          </button>
        </div>
      </div>
    </section>
  )
}
