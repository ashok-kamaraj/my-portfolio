import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

export function usePortfolioMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: 0.16, smoothWheel: true, anchors: true })
      const tick = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.from('.name-mask text', { yPercent: 104, duration: 0.88, ease: 'power4.out' })
      gsap.from('.nav__bar', { y: -12, opacity: 0, duration: 0.56, delay: 0.18, ease: 'power2.out', clearProps: 'transform,opacity' })
      gsap.to('.name-mask', {
        yPercent: -10, ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.from('.id-badge', {
        y: 42, rotation: 4, duration: 1.1, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.id-badge', start: 'top 90%', once: true },
      })
      gsap.from('.element', {
        y: 14, stagger: .022, duration: .42, clearProps: 'transform',
        scrollTrigger: { trigger: '.elements', start: 'top 88%', once: true },
      })
      for (const text of document.querySelectorAll<HTMLElement>('[data-total]')) {
        const count = { n: 0 }
        gsap.to(count, {
          n: Number(text.dataset.total), duration: 1.1, ease: 'power2.out',
          onUpdate: () => { text.textContent = String(Math.round(count.n)) },
          scrollTrigger: { trigger: text, start: 'top 95%', once: true },
        })
      }
      return () => { gsap.ticker.remove(tick); lenis.destroy() }
    })
    return () => media.revert()
  }, [])
}
