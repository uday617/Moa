
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useCinematicScroll() {
  useEffect(() => {
    gsap.utils.toArray('.cinematic-section').forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0, y: 120 },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      )
    })

    gsap.utils.toArray('.parallax-layer').forEach((layer) => {
      gsap.to(layer, {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: layer,
          scrub: true,
        },
      })
    })
  }, [])
}
