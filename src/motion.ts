import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

// Let each entrance finish even when the reader stops scrolling. Reset offscreen.
function entrance(trigger: Element) {
  return { trigger, start: 'top 94%', toggleActions: 'play none none reset', fastScrollEnd: true }
}

function rise(selector: string | Element, options: gsap.TweenVars = {}) {
  const targets = gsap.utils.toArray<Element>(selector)
  if (!targets.length) return
  gsap.from(targets, {
    y: 32, opacity: .25, duration: .76, ease: 'power3.out', stagger: .065,
    scrollTrigger: entrance(targets[0]), ...options,
  })
}

function animateHome() {
  gsap.from('.name-mask text', { yPercent: 104, duration: .88, ease: 'power4.out' })
  gsap.from('.nav__bar', { y: -12, opacity: 0, duration: .56, delay: .18, ease: 'power2.out', clearProps: 'transform,opacity' })
  gsap.timeline({
    scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: .28 },
    defaults: { ease: 'none' },
  })
    .to('.name-mask', { yPercent: -24 }, 0)
    .to('.hero__in', { scale: .96, opacity: .65, transformOrigin: '50% 70%' }, 0)

  for (const title of document.querySelectorAll('main .section-title')) {
    gsap.timeline({ scrollTrigger: entrance(title) })
      .from(title, { y: 38, opacity: .2, duration: .82, ease: 'power3.out' })
      .from(title.querySelector('i'), { scaleX: 0, transformOrigin: 'left', duration: .58, ease: 'power2.out' }, .12)
  }

  // The clip is the pivot. The nested tilt and flip remain under pointer control.
  gsap.timeline({
    scrollTrigger: entrance(document.querySelector('.badge-holder')!),
    defaults: { ease: 'sine.inOut' },
  })
    .from('.badge-holder', { y: -14, duration: .72, ease: 'power2.out' })
    .fromTo('.id-badge', { rotation: -7 }, { rotation: 2.8, duration: .52 }, 0)
    .to('.id-badge', { rotation: -1.1, duration: .42 }, .52)
    .to('.id-badge', { rotation: 0, duration: .46, clearProps: 'transform' })
  rise('.bio-facts dl > div', { y: 18 })
  rise('.families', { y: 18 })
  gsap.from('.element', {
    y: 26, scale: .95, stagger: .02, duration: .55, ease: 'power3.out', clearProps: 'transform',
    scrollTrigger: entrance(document.querySelector('.elements')!),
  })
  rise('.skill-detail')
  rise('.projects', { y: 46, duration: .9 })
  rise('.study', { y: 34, opacity: .08, stagger: .1, duration: .8 })
  rise('#timeline-detail', { y: 42, duration: .85 })
  rise('.year-list', { y: 20, opacity: .7, duration: .65 })
  for (const [index, card] of document.querySelectorAll('.metric').entries()) {
    rise(card, { y: 58, scale: .94, opacity: .12, delay: index * .11, duration: .9 })
  }
  for (const text of document.querySelectorAll<HTMLElement>('[data-total]')) {
    const count = { n: 0 }
    gsap.to(count, {
      n: Number(text.dataset.total), duration: 1.1, ease: 'power2.out',
      onUpdate: () => { text.textContent = String(Math.round(count.n)) },
      scrollTrigger: { trigger: text, start: 'top 95%', once: true },
    })
  }
}

export function usePortfolioMotion() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    const main = document.querySelector('main')
    if (!main) return
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: .11, smoothWheel: true, anchors: { lerp: .16 } })
      const tick = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)
      lenis.on('scroll', ScrollTrigger.update)
      if (main.querySelector('#home')) animateHome()
      else {
        rise('.case-lead > *')
        for (const block of document.querySelectorAll('.case-copy > *')) rise(block)
      }

      // Project panels and study answers change the positions of later sections.
      let refresh: number
      const observer = new ResizeObserver(() => {
        window.clearTimeout(refresh)
        refresh = window.setTimeout(() => ScrollTrigger.refresh(), 150)
      })
      observer.observe(main)
      return () => {
        window.clearTimeout(refresh)
        observer.disconnect()
        gsap.ticker.remove(tick)
        lenis.destroy()
        for (const text of document.querySelectorAll<HTMLElement>('[data-total]')) {
          text.textContent = text.dataset.total!
        }
      }
    })
    return () => media.revert()
  }, [pathname])
}
