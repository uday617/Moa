import { useState, useEffect } from 'react'

const items = [
  { id: 'hero',          label: 'Intro'          },
  { id: 'overview',      label: 'Overview'       },
  { id: 'why',           label: 'The Property'   },
  { id: 'retail',        label: 'Retail'         },
  { id: 'luxury',        label: 'Luxury'         },
  { id: 'leasing',       label: 'Leasing'        },
  { id: 'dining',        label: 'Dining'         },
  { id: 'entertainment', label: 'Entertainment'  },
  { id: 'events',        label: 'Events'         },
  { id: 'venues',        label: 'Venues'         },
  { id: 'sponsorship',   label: 'Sponsorship'    },
  { id: 'contact',       label: 'Contact'        },
]

export default function FloatingDeckNav() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { threshold: 0.3 }
    )
    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    if (window.__locoScroll) {
      window.__locoScroll.scrollTo(`#${id}`, { offset: -80, duration: 1200 })
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:flex flex-col gap-[6px]">
      {items.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => scrollTo(id)}
          className="group relative flex items-center justify-end gap-3 bg-transparent border-none cursor-pointer p-0"
          aria-label={label}
        >
          {/* Label tooltip */}
          <span className="translate-x-2 opacity-0 font-cond text-[10px] uppercase tracking-[0.2em] text-white/60 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 whitespace-nowrap">
            {label}
          </span>
          {/* Dot */}
          <span className={`block rounded-full transition-all duration-300 ${
            active === id
              ? 'w-2 h-2 bg-gold'
              : 'w-1.5 h-1.5 bg-white/25 group-hover:bg-white/60'
          }`} />
        </button>
      ))}
    </div>
  )
}
