import { useScrollReveal } from '../hooks/useScrollReveal'

const attractions = [
  {
    title: 'Nickelodeon Universe',
    tag: 'Indoor Theme Park',
    desc: '7-acre indoor theme park with 27 rides and attractions. The only indoor Nickelodeon-themed amusement park in the world — a standalone destination that drives repeat visits year-round.',
    stats: [{ v: '27', l: 'Rides & Attractions' }, { v: '7', l: 'Acre Indoor Park' }],
    img: 'https://images.pexels.com/photos/2132009/pexels-photo-2132009.jpeg?auto=compress&cs=tinysrgb&w=1200',
    color: '#c8a96e',
  },
  {
    title: 'SEA LIFE Aquarium',
    tag: 'World-Class Attraction',
    desc: 'An immersive underwater journey featuring sharks, rays, and thousands of sea creatures. A top family destination that extends visit duration and drives ticket revenue independent of retail.',
    stats: [{ v: '10K+', l: 'Sea Creatures' }, { v: '1.2M', l: 'Annual Visitors' }],
    img: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1200',
    color: '#4a90b8',
  },
  {
    title: 'Live Entertainment',
    tag: 'Events Platform',
    desc: "Celebrity appearances, touring concerts, international brand activations, and 400+ events annually. MOA is not a venue — it's a global stage with 40 million built-in attendees.",
    stats: [{ v: '400+', l: 'Events Per Year' }, { v: '40M', l: 'Built-In Audience' }],
    img: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1200',
    color: '#e87a5a',
  },
]

const differentiators = [
  { icon: '🎢', label: 'Indoor Theme Park', sub: 'Open 365 days' },
  { icon: '🦈', label: 'Aquarium', sub: '10K+ sea creatures' },
  { icon: '🎵', label: 'Live Concerts', sub: 'World-class artists' },
  { icon: '🛹', label: 'Mini Golf', sub: '18-hole experience' },
  { icon: '🎳', label: 'Bowling', sub: 'Premium lanes' },
  { icon: '🎮', label: 'Arcade & Gaming', sub: 'Immersive zones' },
]

export default function Entertainment() {
  const headerRef = useScrollReveal()
  const gridRef   = useScrollReveal()
  const diffRef   = useScrollReveal()

  return (
    <section id="entertainment" className="bg-[#080808] py-24 md:py-32">

      <div ref={headerRef} className="sr px-6 md:px-12 max-w-7xl mx-auto mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div>
            <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-4 block">Entertainment & Attractions</span>
            <h2 className="font-serif font-light leading-tight tracking-tight text-white" style={{fontSize:'clamp(2.4rem,4.5vw,4rem)'}}>
              A Destination<br /><em className="text-gold italic">Beyond Shopping.</em>
            </h2>
          </div>
          <div>
            <p className="text-sm font-light leading-relaxed text-white/65 mb-4">
              MOA is the only property in North America where an indoor theme park, world-class aquarium, live concert venue, and 500+ retail stores share the same address. Attractions are equal destination drivers.
            </p>
            <p className="text-sm font-light leading-relaxed text-white/65">
              For tenants and partners, this means foot traffic that does not depend on the retail calendar. Visitors come for experiences and stay for shopping.
            </p>
          </div>
        </div>
      </div>

      <div ref={gridRef} className="sr grid grid-cols-1 md:grid-cols-3">
        {attractions.map((a, i) => (
          <div key={i} className="relative h-[480px] md:h-[560px] overflow-hidden group cursor-pointer">
            <img
              src={a.img}
              alt={a.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover brightness-[0.35] group-hover:brightness-[0.25] group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-between p-8 z-10">
              <span className="font-cond text-[10px] font-bold tracking-[0.2em] uppercase text-black px-3 py-1.5 w-fit" style={{background: a.color}}>{a.tag}</span>
              <div>
                <div className="w-6 h-px bg-gold mb-4" />
                <h3 className="font-serif text-2xl md:text-3xl font-light text-white mb-3">{a.title}</h3>
                <p className="text-xs text-white/60 leading-relaxed mb-5 max-w-xs">{a.desc}</p>
                <div className="flex gap-6">
                  {a.stats.map((s, j) => (
                    <div key={j}>
                      <div className="font-serif text-xl font-light text-gold">{s.v}</div>
                      <div className="font-cond text-[9px] tracking-[0.1em] uppercase text-white/45">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div ref={diffRef} className="sr px-6 md:px-12 max-w-7xl mx-auto mt-16">
        <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-8 block text-center">What's Under One Roof</span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-[#252525]" style={{gap:'1px', background:'#252525'}}>
          {differentiators.map((d, i) => (
            <div key={i} className="bg-[#111111] hover:bg-[#1a1a1a] p-6 text-center transition-colors duration-300">
              <div className="text-2xl mb-3">{d.icon}</div>
              <div className="font-cond text-[12px] font-semibold tracking-wide text-white mb-1">{d.label}</div>
              <div className="font-cond text-[10px] text-white/40">{d.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
