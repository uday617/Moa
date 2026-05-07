import { useScrollReveal } from '../hooks/useScrollReveal'
import { demographics } from '../data'

const pillars = [
  { icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5 text-gold">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
      </svg>
    ), title: 'Global Access', desc: '20 min from MSP Airport. Direct light rail connection from downtown Minneapolis.' },
  { icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5 text-gold">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ), title: 'National Draw', desc: '40% of visitors travel 150+ miles to reach MOA — making it a true destination, not a local mall.' },
  { icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5 text-gold">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ), title: 'Dwell Time', desc: 'Average visit exceeds 3 hours. Shoppers stay, spend, and return — driving multiple revenue moments.' },
  { icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5 text-gold">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
      </svg>
    ), title: '$2B+ Economic Impact', desc: 'Annual economic contribution to the state of Minnesota — a measurable force.' },
]

export default function WhyMOA() {
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal()

  return (
    <section id="why" className="bg-[#111111]">
      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left */}
        <div ref={leftRef} className="sr">
          <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-4 block">The Property</span>
          <h2 className="font-serif font-light leading-[1.1] tracking-tight text-white mb-6" style={{fontSize:'clamp(2.4rem,4.5vw,4rem)'}}>
            Not a Mall.<br /><em className="text-gold italic">A Metropolis.</em>
          </h2>
          <p className="text-sm font-light leading-relaxed text-white/65 mb-4 max-w-lg">
            Mall of America isn't measured against other malls. It's measured against cities, stadiums, and global entertainment destinations. With 5.6 million square feet, 40 million annual visitors, and attractions that include a full-scale indoor theme park and aquarium, MOA operates as its own ecosystem.
          </p>
          <p className="text-sm font-light leading-relaxed text-white/65 mb-8 max-w-lg">
            Located 20 minutes from Minneapolis–Saint Paul International Airport, it draws visitors from across the Midwest, the nation, and the world — making every square foot a platform with national reach.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pillars.map((p, i) => (
              <div key={i} className="flex gap-3 p-5 border border-[#252525] bg-white/[0.015] hover:border-gold/30 transition-colors duration-300">
                <div className="mt-0.5 shrink-0">{p.icon}</div>
                <div>
                  <strong className="font-cond text-[13px] font-semibold tracking-wide text-white block mb-1">{p.title}</strong>
                  <p className="text-xs text-white/55 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right image stack */}
        <div ref={rightRef} className="sr sr-d2 relative h-[420px] md:h-[520px]">
          <div className="absolute top-0 right-0 w-4/5 h-3/4 overflow-hidden border border-[#252525]">
            <img
              src="https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Mall of America interior"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-[55%] h-[55%] overflow-hidden border-4 border-[#111111]">
            <img
              src="https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Shopping experience"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-8 left-8 font-cond text-[10px] font-bold tracking-[0.25em] text-black bg-gold px-3 py-1.5 z-10">EST. 1992</div>
        </div>
      </div>

      {/* Demographics bar */}
      <div className="border-t border-[#252525] bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-0">
          {demographics.map((d, i) => (
            <div key={d.label} className="flex items-center">
              <div className="flex flex-col items-center gap-1 py-5 px-6 md:px-10">
                <strong className="font-cond text-[10px] font-semibold tracking-[0.12em] uppercase text-white/50">{d.label}</strong>
                <span className="font-serif text-xl md:text-2xl font-light text-gold">{d.value}</span>
              </div>
              {i < demographics.length - 1 && <div className="w-px h-9 bg-[#252525]" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
