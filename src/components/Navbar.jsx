import { useState, useEffect } from 'react'

const links = [
  { href: '#why',           label: 'The Property' },
  { href: '#retail',        label: 'Retail'        },
  { href: '#leasing',       label: 'Leasing'       },
  { href: '#dining',        label: 'Dining'        },
  { href: '#entertainment', label: 'Entertainment' },
  { href: '#events',        label: 'Events'        },
  { href: '#venues',        label: 'Venues'        },
  { href: '#sponsorship',   label: 'Sponsorship'   },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setOpen(false)
    if (window.__locoScroll) {
      window.__locoScroll.scrollTo(id, { offset: -80, duration: 1200 })
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between transition-all duration-500
        ${scrolled ? 'py-3 px-6 md:px-12 bg-black/95 backdrop-blur-xl border-b border-[#252525]' : 'py-5 px-6 md:px-12 bg-transparent'}`}>

        {/* Logo */}
        <button onClick={() => scrollTo('#hero')}
          className="font-cond text-2xl font-bold tracking-[0.22em] text-gold cursor-pointer border-none bg-transparent">
          MOA
        </button>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {links.map(l => (
            <button key={l.href} onClick={() => scrollTo(l.href)}
              className="font-cond text-[11px] font-normal tracking-[0.12em] uppercase text-white/60 hover:text-white transition-colors duration-300 border-none bg-transparent cursor-pointer">
              {l.label}
            </button>
          ))}
          <button onClick={() => scrollTo('#contact')}
            className="font-cond text-xs font-bold tracking-[0.15em] uppercase text-black bg-gold px-5 py-2.5 hover:bg-gold-light transition-colors duration-300 border-none cursor-pointer">
            Let's Talk
          </button>
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)}
          className="lg:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1"
          aria-label="Open menu">
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${open ? 'rotate-45 translate-y-[6px]' : ''}`} />
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${open ? '-rotate-45 -translate-y-[6px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-6 transition-all duration-500 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {links.map(l => (
          <button key={l.href} onClick={() => scrollTo(l.href)}
            className="font-serif text-3xl font-light text-white hover:text-gold transition-colors duration-300 bg-transparent border-none cursor-pointer">
            {l.label}
          </button>
        ))}
        <button onClick={() => scrollTo('#contact')}
          className="font-cond text-base font-bold tracking-[0.15em] uppercase text-black bg-gold px-10 py-4 mt-4 hover:bg-gold-light transition-colors duration-300 border-none cursor-pointer">
          Let's Talk
        </button>
      </div>
    </>
  )
}
