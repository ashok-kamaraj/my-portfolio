import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation, person } from '../data/portfolio'

export function Header({ detail = false }: { detail?: boolean }) {
  const [current, setCurrent] = useState(detail ? 'work' : '')
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const base = detail ? '/' : ''

  useEffect(() => {
    if (detail) return
    const sections = document.querySelectorAll('main > section, #contact')
    let observer: IntersectionObserver
    function watch() {
      observer?.disconnect()
      const edge = Math.floor(innerHeight * 0.49)
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id === 'home' ? '' : entry.target.id)
        }
      }, { rootMargin: '-' + edge + 'px 0px' })
      sections.forEach(section => observer.observe(section))
    }
    watch()
    window.addEventListener('resize', watch)
    return () => { observer.disconnect(); window.removeEventListener('resize', watch) }
  }, [detail])

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const breakpoint = matchMedia('(min-width: 960px)')
    breakpoint.addEventListener('change', close)
    document.body.classList.add('menu-open')
    return () => {
      document.body.classList.remove('menu-open')
      breakpoint.removeEventListener('change', close)
    }
  }, [open])

  return <header className="nav" data-raised={!!current} data-open={open} data-dark={current === 'contact'}
    data-section={detail ? undefined : current}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
    onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus() } }}>
    <nav className="wrap nav__bar" aria-label="Portfolio">
      <a className="skip-link" href="#top" onClick={() => setOpen(false)}>Skip to content</a>
      <a className="nav__logo" href={base + '#top'} onClick={() => setOpen(false)} aria-label={person.name + ' home'}>
        <span className="monogram">{person.initials}</span><span>{person.name}</span>
      </a>
      <button className="menu-button" ref={toggle} type="button" aria-expanded={open}
        aria-controls="index" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <div className="site-index" id="index">
        {navigation.map(([id, label]) => <a key={id} href={base + '#' + id}
          onClick={() => setOpen(false)} aria-current={current === id ? 'location' : undefined}>{label}</a>)}
      </div>
    </nav>
  </header>
}
