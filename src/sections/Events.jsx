import { useScrollReveal } from '../hooks/useScrollReveal'
import { eventHighlights } from '../data'

const modules = [
  { title: 'Live Concerts',         desc: 'Indoor venue capacity up to 20,000. State-of-the-art sound, lighting, and production infrastructure.',               cta: 'Book a Concert',        img: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { title: 'Brand Activations',     desc: 'High-traffic common areas, rotundas, and dedicated activation zones — your brand front and center to 40M visitors.',  cta: 'Plan an Activation',    img: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { title: 'Corporate & Convention',desc: 'Full convention-scale event spaces for conferences, product launches, press events, and corporate gatherings.',        cta: 'Book Corporate Space',  img: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800' },
]

const venues = [
  { name: 'Rotunda Stage',         cap: '2,500',   sqft: '12,000 sqft', desc: 'The iconic center of MOA — premium sightlines from all 4 levels.' },
  { name: 'Performing Arts Center',cap: '5,000',   sqft: '28,000 sqft', desc: 'State-of-the-art staging for concerts, theatrical productions, and broadcasts.' },
  { name: 'Exposition Hall',       cap: '15,000',  sqft: '85,000 sqft', desc: 'Convention-grade space for trade shows, product launches, and corporate events.' },
  { name: 'Outdoor Plaza',         cap: '10,000+', sqft: 'Open Air',    desc: 'Seasonal programming space ideal for outdoor concerts, festivals, and brand activations.' },
]

export default function Events() {
  const headerRef     = useScrollReveal()
  const gridRef       = useScrollReveal()
  const venuesRef     = useScrollReveal()
  const highlightsRef = useScrollReveal()
  const scrollTo      = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="events" className="bg-[#111111]">
      {/* Header */}
      <div className="px-6 md:px-12 pt-24 md:pt-32 pb-12">
        <div ref={headerRef} className="sr text-center max-w-2xl mx-auto">
          <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-4 block">Events Platform</span>
          <h2 className="font-serif font-light leading-tight tracking-tight text-white mb-5" style={{fontSize:'clamp(2.4rem,4.5vw,4rem)'}}>
            America's Stage.<br /><em className="text-gold italic">Your Event.</em>
          </h2>
          <p className="text-sm font-light leading-relaxed text-white/65">
            MOA hosts 400+ events per year — from celebrity appearances and product launches to major concerts and international brand activations. The infrastructure, the audience, and the reach are already here.
          </p>
        </div>
      </div>

      {/* Event modules — full-bleed image cards */}
      <div ref={gridRef} className="sr grid grid-cols-1 md:grid-cols-3">
        {modules.map((m, i) => (
          <div key={i} className="relative h-80 md:h-[480px] overflow-hidden group cursor-pointer">
            <img
              src={m.img}
              alt={m.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-50 brightness-[0.4]"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-8 z-10">
              <div className="w-6 h-px bg-gold mb-4" />
              <h3 className="font-serif text-2xl font-light text-white mb-3">{m.title}</h3>
              <p className="text-xs text-white/65 leading-relaxed mb-5">{m.desc}</p>
              <button onClick={scrollTo}
                className="font-cond text-[11px] font-semibold tracking-[0.12em] uppercase text-white border border-white/45 px-5 py-2.5 w-fit hover:bg-white/10 transition-colors duration-300 bg-transparent cursor-pointer">
                {m.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Venue modules */}
      <div ref={venuesRef} className="sr px-6 md:px-12 py-20 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold">Venue Capabilities</span>
          <button onClick={scrollTo}
            className="font-cond text-[11px] font-bold tracking-[0.12em] uppercase text-gold border border-gold/40 px-5 py-2 hover:bg-gold hover:text-black transition-all duration-300 bg-transparent cursor-pointer">
            Download Venue Guide
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#252525]"
          style={{gap:'1px',background:'#252525'}}>
          {venues.map((v, i) => (
            <div key={i} className="bg-[#111111] hover:bg-[#1a1a1a] p-7 transition-colors duration-300 group cursor-pointer" onClick={scrollTo}>
              <h4 className="font-serif text-lg font-light text-gold mb-2 group-hover:text-gold-light transition-colors">{v.name}</h4>
              <div className="flex gap-3 mb-4">
                <span className="font-cond text-[10px] tracking-[0.1em] text-white/40 border border-[#252525] px-2 py-0.5">{v.cap} cap.</span>
                <span className="font-cond text-[10px] tracking-[0.1em] text-white/40 border border-[#252525] px-2 py-0.5">{v.sqft}</span>
              </div>
              <p className="text-xs text-white/55 leading-relaxed mb-4">{v.desc}</p>
              <span className="font-cond text-[10px] tracking-[0.12em] uppercase text-gold/60 group-hover:text-gold transition-colors">Inquire →</span>
            </div>
          ))}
        </div>
      </div>

      {/* Highlights */}
      <div ref={highlightsRef} className="sr px-6 md:px-12 pb-24 md:pb-32 max-w-7xl mx-auto">
        <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-8 block">Recent Highlights</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#252525]"
          style={{gap:'1px',background:'#252525'}}>
          {eventHighlights.map((h, i) => (
            <div key={i} className="bg-[#111111] hover:bg-[#1a1a1a] p-7 transition-colors duration-300">
              <span className="font-cond text-[11px] font-bold tracking-[0.15em] text-gold block mb-3">{h.year}</span>
              <h4 className="font-serif text-base font-light text-white mb-3 leading-snug">{h.title}</h4>
              <p className="text-xs text-white/55 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>

        {/* Events CTA strip */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6 px-8 py-8 border border-gold/20 bg-gold/5">
          <div>
            <h4 className="font-serif text-xl font-light text-white mb-1">Ready to Book Your Event?</h4>
            <p className="text-sm text-white/55">Concerts · Product Launches · Corporate Events · Brand Activations</p>
          </div>
          <button onClick={scrollTo}
            className="font-cond text-[11px] font-bold tracking-[0.15em] uppercase text-black bg-gold px-8 py-3.5 hover:bg-gold-light transition-colors duration-300 border-none cursor-pointer shrink-0">
            Start Event Inquiry
          </button>
        </div>
      </div>
    </section>
  )
}
