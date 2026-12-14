import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

export default defineNuxtPlugin(() => {
  gsap.registerPlugin(ScrollTrigger, Flip, SplitText)
  ScrollTrigger.config({
    ignoreMobileResize: true,
  })

  let lenis: Lenis | null = null
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (typeof window !== 'undefined' && !reducedMotion) {
    lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time: number) => {
      lenis?.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    // Sync smooth hash anchor clicks through Lenis
    document.addEventListener('click', (event) => {
      const target = (event.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!target) return
      const href = target.getAttribute('href')
      if (!href || href === '#') return

      if (href === '#top') {
        event.preventDefault()
        lenis?.scrollTo(0, { duration: 0.9 })
        return
      }

      const dest = document.querySelector(href)
      if (dest instanceof HTMLElement) {
        event.preventDefault()
        lenis?.scrollTo(dest, { offset: -56, duration: 0.95 })
        history.replaceState(null, '', href)
      }
    })
  }

  return {
    provide: {
      gsap,
      ScrollTrigger,
      Flip,
      SplitText,
      lenis,
    },
  }
})
