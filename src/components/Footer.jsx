const nav = [
  { label: 'The Property', href: '#why'           },
  { label: 'Retail',       href: '#retail'        },
  { label: 'Leasing',      href: '#leasing'       },
  { label: 'Dining',       href: '#dining'        },
  { label: 'Entertainment',href: '#entertainment' },
  { label: 'Events',       href: '#events'        },
  { label: 'Venues',       href: '#venues'        },
  { label: 'Sponsorship',  href: '#sponsorship'   },
  { label: 'Contact',      href: '#contact'       },
]

export default function Footer() {
  const scrollTop = () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-[#050505] border-t border-[#1a1a1a] px-6 md:px-12 py-16">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-12">
          {/* Brand */}
          <div className="max-w-xs">
            <button onClick={scrollTop} className="font-cond text-3xl font-bold tracking-[0.22em] text-gold bg-transparent border-none cursor-pointer p-0 mb-4 block">
              MOA
            </button>
            <p className="text-xs text-white/40 leading-relaxed font-light">
              Mall of America. 60 East Broadway, Bloomington, MN 55425.
              The world's premier retail, entertainment, and events destination.
            </p>
          </div>

          {/* Nav */}
          <div className="grid grid-cols-3 gap-x-12 gap-y-3">
            {nav.map(n => (
              <a key={n.href} href={n.href}
                className="font-cond text-[11px] tracking-[0.12em] uppercase text-white/40 hover:text-gold transition-colors duration-300">
                {n.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="text-right">
            <p className="font-cond text-[10px] tracking-[0.2em] uppercase text-white/30 mb-3">Ready to partner?</p>
            <a href="#contact"
              className="font-cond text-[11px] font-bold tracking-[0.15em] uppercase text-black bg-gold px-6 py-3 hover:bg-white transition-colors duration-300 inline-block">
              Start a Conversation
            </a>
          </div>
        </div>

        <div className="border-t border-[#1a1a1a] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-cond text-[10px] tracking-[0.1em] text-white/25">
            © {new Date().getFullYear()} Mall of America. All rights reserved. This is a sales presentation tool.
          </p>
          <p className="font-cond text-[10px] tracking-[0.1em] text-white/20">
            Leasing · Sponsorship · Events
          </p>
        </div>
      </div>
    </footer>
  )
}
