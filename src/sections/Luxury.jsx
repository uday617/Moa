import { useScrollReveal } from '../hooks/useScrollReveal'
import { luxuryFeatures } from '../data'

export default function Luxury() {
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal()
  const scrollTo = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="luxury" className="bg-[#080808] py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* Left — image */}
        <div ref={leftRef} className="sr relative h-[400px] md:h-[560px] order-2 lg:order-1">
          <img
            src="https://images.pexels.com/photos/1345562/pexels-photo-1345562.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Luxury retail interior"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{background:'linear-gradient(to right,rgba(8,8,8,0.1),rgba(8,8,8,0.6))'}} />
          {/* Floating stat */}
          <div className="absolute bottom-8 left-8 right-8 border border-gold/30 p-6 backdrop-blur-md bg-black/60">
            <p className="font-cond text-[10px] tracking-[0.2em] uppercase text-gold mb-2">Luxury Wing</p>
            <p className="font-serif text-2xl font-light text-white">A destination within a destination.</p>
          </div>
        </div>

        {/* Right — copy */}
        <div ref={rightRef} className="sr sr-d2 order-1 lg:order-2">
          <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-4 block">Luxury</span>
          <h2 className="font-serif font-light leading-tight tracking-tight text-white mb-6" style={{fontSize:'clamp(2.4rem,4.5vw,4rem)'}}>
            Elevated Beyond<br /><em className="text-gold italic">Expectation.</em>
          </h2>
          <p className="text-sm font-light leading-relaxed text-white/65 mb-4 max-w-lg">
            MOA's luxury wing operates at a different register entirely — a curated environment designed for premium brands, discerning clientele, and the kind of dwell time that drives considered purchase decisions.
          </p>
          <p className="text-sm font-light leading-relaxed text-white/65 mb-10 max-w-lg">
            With elevated finishes, concierge services, and a controlled tenant mix, this is not a luxury floor — it's a luxury destination within a destination.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#252525] border border-[#252525] mb-10">
            {luxuryFeatures.map((f, i) => (
              <div key={i} className="bg-[#080808] hover:bg-[#111111] p-6 transition-colors duration-300">
                <div className="w-6 h-px bg-gold mb-4" />
                <h4 className="font-cond text-sm font-semibold tracking-wide text-white mb-2">{f.title}</h4>
                <p className="text-xs text-white/55 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <button onClick={scrollTo}
            className="font-cond text-xs font-bold tracking-[0.15em] uppercase text-black bg-gold px-8 py-4 hover:bg-gold-light transition-colors duration-300 border-none cursor-pointer">
            Inquire About Luxury Space
          </button>
        </div>
      </div>
    </section>
  )
}
