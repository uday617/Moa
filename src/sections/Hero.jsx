import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

const VIDEO_SEQUENCE = [
  {
    src: '/mall-interior.mp4',
    fallback: '/shopping.mp4',
    duration: 5000,
    headline: <>More Than a Mall.<br /><em className="text-gold italic">A Global Destination.</em></>,
    sub: '40 million visitors. 500+ brands. One address.',
  },
  {
    src: '/mall-crowd.mp4',
    fallback: '/shopping.mp4',
    duration: 4500,
    headline: <>America&apos;s Premier<br /><em className="text-gold italic">Retail Platform.</em></>,
    sub: "5.6 million sq ft. The world's most visited mall.",
  },
  {
    src: '/mall-luxury.mp4',
    fallback: '/lights.mp4',
    duration: 5000,
    headline: <>Where Brands<br /><em className="text-gold italic">Become Icons.</em></>,
    sub: 'Your next opportunity starts here.',
  },
]

function VideoSlide({ video, active, preload }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    if (active) { ref.current.currentTime = 0; ref.current.play().catch(() => { }) }
    else ref.current.pause()
  }, [active])

  return (
    <video
      ref={ref} muted loop playsInline
      preload={preload ? 'auto' : 'none'}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}
      style={{ filter: 'brightness(0.45)' }}
      onError={(e) => { if (e.target.src !== video.fallback) e.target.src = video.fallback }}
    >
      <source src={video.src} type="video/mp4" />
    </video>
  )
}

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [textKey, setTextKey] = useState(0)
  const [ready, setReady] = useState(false)

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  // Loader 
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2900)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent(c => (c + 1) % VIDEO_SEQUENCE.length)
      setTextKey(k => k + 1)
    }, VIDEO_SEQUENCE[current].duration)
    return () => clearTimeout(timer)
  }, [current])

  const slide = VIDEO_SEQUENCE[current]

  return (
    <section id="hero" className="relative h-screen bg-black overflow-hidden">

      {VIDEO_SEQUENCE.map((v, i) => (
        <VideoSlide key={i} video={v} active={current === i} preload={i === 0} />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/30 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent z-10" />
      <div className="absolute inset-0 opacity-[0.025] z-10"
        style={{ backgroundImage: 'linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)', backgroundSize: '100px 100px' }} />

      <div className="relative z-20 flex h-full flex-col items-center justify-center text-center px-6">
        {ready && (
          <>
            <motion.div
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="h-px bg-gold mb-6"
              style={{ width: '50px', transformOrigin: 'left' }}
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="font-cond uppercase tracking-[0.45em] text-gold text-[11px] mb-8"
            >
              Bloomington, Minnesota · Est. 1992
            </motion.p>

            <AnimatePresence mode="wait">
              <motion.h1
                key={`h-${textKey}`}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif font-light leading-[1.0] text-white max-w-4xl"
                style={{ fontSize: 'clamp(2.8rem,7.5vw,6.5rem)', letterSpacing: '-0.02em' }}
              >
                {slide.headline}
              </motion.h1>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={`s-${textKey}`}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 text-white/60 text-sm font-light tracking-wide max-w-md"
              >
                {slide.sub}
              </motion.p>
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-10 flex flex-wrap justify-center gap-4"
            >
              <button onClick={() => scrollTo('leasing')}
                className="font-cond text-[11px] font-bold tracking-[0.18em] uppercase text-black bg-gold px-8 py-4 hover:bg-white transition-colors duration-300 border-none cursor-pointer">
                Explore Leasing
              </button>
              <button onClick={() => scrollTo('events')}
                className="font-cond text-[11px] font-bold tracking-[0.18em] uppercase text-white border border-white/35 px-8 py-4 hover:border-gold hover:text-gold transition-colors duration-300 bg-transparent cursor-pointer">
                Host an Event
              </button>
            </motion.div>

            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
              {VIDEO_SEQUENCE.map((_, i) => (
                <button key={i}
                  onClick={() => { setCurrent(i); setTextKey(k => k + 1) }}
                  className={`h-px transition-all duration-500 cursor-pointer border-none ${current === i ? 'w-8 opacity-80' : 'w-3 opacity-25 hover:opacity-50'}`}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 cursor-pointer"
              onClick={() => scrollTo('overview')}
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                className="w-px h-10 bg-gradient-to-b from-white/50 to-transparent mx-auto"
              />
            </motion.div>
          </>
        )}
      </div>
    </section>
  )
}