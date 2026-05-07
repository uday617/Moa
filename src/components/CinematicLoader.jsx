import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function CinematicLoader() {
  const [phase, setPhase] = useState(0)
  const [hide, setHide]   = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600)
    const t2 = setTimeout(() => setPhase(2), 1400)
    const t3 = setTimeout(() => setHide(true), 2800)
    return () => [t1, t2, t3].forEach(clearTimeout)
  }, [])

  if (hide) return null

  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        animate={phase >= 2 ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
      >
        {/* Subtle grid lines */}
        <div className="absolute inset-0 opacity-10"
          style={{backgroundImage:'linear-gradient(#c8a96e22 1px,transparent 1px),linear-gradient(90deg,#c8a96e22 1px,transparent 1px)', backgroundSize:'80px 80px'}} />

        <div className="text-center relative z-10">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: phase >= 1 ? 1 : 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="h-px bg-gold mb-8 origin-left"
            style={{ width: '200px', margin: '0 auto 2rem auto' }}
          />

          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.5em' }}
            animate={{ opacity: phase >= 1 ? 1 : 0, letterSpacing: phase >= 1 ? '0.4em' : '0.5em' }}
            transition={{ duration: 0.6 }}
            className="font-cond text-[10px] font-semibold tracking-[0.4em] uppercase text-gold/80 mb-4"
          >
            Bloomington, Minnesota
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 20 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif font-light text-white"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '-0.01em' }}
          >
            Mall of America
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 1 ? 0.5 : 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-cond text-xs tracking-[0.3em] uppercase text-white/50 mt-3"
          >
            The World's Premier Retail & Entertainment Destination
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: phase >= 1 ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="h-px bg-gold mt-8 origin-right"
            style={{ width: '200px', margin: '2rem auto 0 auto' }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
