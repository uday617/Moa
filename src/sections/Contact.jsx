import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const interests = [
  { id: 'lease',   icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-6 h-6 text-gold">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ), title: 'Retail Leasing',   desc: 'Luxury, flagship, pop-up & standard retail opportunities' },
  { id: 'sponsor', icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-6 h-6 text-gold">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ), title: 'Sponsorship',      desc: 'Brand partnerships, naming rights, and activation packages' },
  { id: 'event',   icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-6 h-6 text-gold">
        <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
      </svg>
    ), title: 'Events & Venues',  desc: 'Concerts, corporate events, product launches, conventions' },
]

export default function Contact() {
  const [selected, setSelected] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const ref = useScrollReveal()

  return (
    <section id="contact" className="bg-[#111111] py-24 md:py-32 px-6 md:px-12 border-t border-[#252525]">
      <div ref={ref} className="sr max-w-3xl mx-auto text-center">
        <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-4 block">Take the Next Step</span>
        <h2 className="font-serif font-light leading-tight text-white mb-5" style={{fontSize:'clamp(2.8rem,5.5vw,5rem)'}}>
          Be Part of<br /><em className="text-gold italic">America's Stage.</em>
        </h2>
        <p className="text-sm font-light leading-relaxed text-white/65 max-w-md mx-auto mb-10">
          Whether you're exploring retail space, a sponsorship partnership, or planning your next major event — the conversation starts here.
        </p>

        {/* Interest cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#252525] mb-6 text-left"
          style={{gap:'1px',background:'#252525'}}>
          {interests.map(int => (
            <div key={int.id} onClick={() => setSelected(int.id)}
              className={`p-6 cursor-pointer transition-all duration-300
                ${selected === int.id ? 'bg-[#111111] outline outline-2 outline-gold -outline-offset-2' : 'bg-[#1a1a1a] hover:bg-[#111111]'}`}>
              <div className="mb-3">{int.icon}</div>
              <h3 className="font-cond text-sm font-semibold tracking-wide text-white mb-1">{int.title}</h3>
              <p className="text-xs text-white/50 leading-relaxed">{int.desc}</p>
            </div>
          ))}
        </div>

        {/* Form */}
        {!submitted ? (
          <div className="text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              {[['First Name','Jane'],['Last Name','Smith']].map(([label,ph]) => (
                <div key={label}>
                  <label className="font-cond text-[10px] font-semibold tracking-[0.12em] uppercase text-white/50 block mb-2">{label}</label>
                  <input type="text" placeholder={ph}
                    className="w-full bg-white/[0.04] border border-[#252525] text-white font-sans text-sm font-light px-4 py-3.5 focus:border-gold transition-colors duration-300 placeholder:text-white/25" />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              {[['Company','Your Brand / Agency'],['Email','jane@company.com']].map(([label,ph]) => (
                <div key={label}>
                  <label className="font-cond text-[10px] font-semibold tracking-[0.12em] uppercase text-white/50 block mb-2">{label}</label>
                  <input type={label==='Email'?'email':'text'} placeholder={ph}
                    className="w-full bg-white/[0.04] border border-[#252525] text-white font-sans text-sm font-light px-4 py-3.5 focus:border-gold transition-colors duration-300 placeholder:text-white/25" />
                </div>
              ))}
            </div>
            <div className="mb-4">
              <label className="font-cond text-[10px] font-semibold tracking-[0.12em] uppercase text-white/50 block mb-2">Interest</label>
              <select value={selected} onChange={e => setSelected(e.target.value)}
                className="w-full bg-white/[0.04] border border-[#252525] text-white font-sans text-sm font-light px-4 py-3.5 focus:border-gold transition-colors duration-300 cursor-pointer">
                <option value="" className="bg-[#111111]">Select your primary interest...</option>
                <option value="lease"   className="bg-[#111111]">Retail Leasing</option>
                <option value="luxury"  className="bg-[#111111]">Luxury / Flagship Leasing</option>
                <option value="dining"  className="bg-[#111111]">F&B Space</option>
                <option value="popup"   className="bg-[#111111]">Pop-Up Space</option>
                <option value="sponsor" className="bg-[#111111]">Sponsorship Partnership</option>
                <option value="event"   className="bg-[#111111]">Event / Venue Booking</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="font-cond text-[10px] font-semibold tracking-[0.12em] uppercase text-white/50 block mb-2">Tell us about your opportunity</label>
              <textarea rows={4} placeholder="Share what you're looking to achieve..."
                className="w-full bg-white/[0.04] border border-[#252525] text-white font-sans text-sm font-light px-4 py-3.5 focus:border-gold transition-colors duration-300 resize-y placeholder:text-white/25" />
            </div>
            <button onClick={() => setSubmitted(true)}
              className="w-full font-cond text-sm font-bold tracking-[0.18em] uppercase text-black bg-gold py-5 hover:bg-gold-light transition-colors duration-300 border-none cursor-pointer">
              Submit Inquiry
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3 mt-4 font-cond text-sm tracking-wide text-gold border border-gold/25 px-6 py-5 justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 shrink-0">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Thank you. A member of our team will be in touch within 24 hours.
          </div>
        )}
      </div>
    </section>
  )
}
