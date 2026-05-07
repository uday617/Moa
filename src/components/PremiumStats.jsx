import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef } from 'react'

const stats = [
  { num: 40,  suffix: 'M+',     label: 'Annual Visitors',       sub: 'More than Disneyland', decimal: false },
  { num: 2.1, suffix: 'B',      label: 'Consumer Spend / Year', sub: 'Annual economic output', decimal: true },
  { num: 5.6, suffix: 'M sqft', label: 'Total Property Size',   sub: '78 football fields',    decimal: true  },
  { num: 400, suffix: '+',      label: 'Events Per Year',        sub: 'Concerts to conventions',decimal: false},
]

function AnimatedNumber({ num, decimal }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const motionVal = useMotionValue(0)
  const displayed = useTransform(motionVal, v => decimal ? v.toFixed(1) : Math.floor(v).toString())

  useEffect(() => {
    if (isInView) {
      animate(motionVal, num, { duration: 2, ease: [0.16, 1, 0.3, 1] })
    }
  }, [isInView, num, motionVal])

  return <motion.span ref={ref}>{displayed}</motion.span>
}

export default function PremiumStats() {
  return (
    <section id="overview" className="bg-black px-6 md:px-12 py-20 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-cond text-[11px] font-semibold tracking-[0.25em] uppercase text-gold/70">By the Numbers</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#252525]" style={{gap:'1px', background:'#252525'}}>
          {stats.map((s, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="bg-[#0a0a0a] hover:bg-[#111111] border-0 p-8 md:p-10 transition-all duration-500 group"
            >
              <div className="font-serif font-light text-gold mb-2 leading-none" style={{fontSize:'clamp(2.5rem,4vw,3.5rem)'}}>
                <AnimatedNumber num={s.num} decimal={s.decimal} />{s.suffix}
              </div>
              <div className="font-cond text-[12px] font-semibold tracking-[0.12em] uppercase text-white mb-1">{s.label}</div>
              <div className="font-cond text-[10px] tracking-[0.1em] text-white/35">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
