import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Building2, BriefcaseBusiness, Users, Plus } from 'lucide-react'
import { animate } from 'motion/mini'
import { learning, milestones, person, projects, timeline } from '../data/portfolio'
import { SectionTitle } from '../components/SectionTitle'

export function Learning() {
  const [selected, setSelected] = useState(0)
  return <section id="learning" className="section">
    <div className="wrap">
      <div className="study-grid">
        <div>
          <SectionTitle index="04" label="Study notes">Always<br /> <em>learning.</em></SectionTitle>
          <p className="intro-line">Topics I work with across React, mobile platforms, security and AI.</p>
          <a className="text-link" href={projects[2].href}>See the AI project <ArrowUpRight size={17} /></a>
        </div>
        <div>{learning.map(([subject, detail], i) => <div className="study" key={subject} data-open={selected === i}>
          <h3><button type="button" aria-expanded={selected === i} aria-controls={'study-' + i}
            onClick={() => setSelected(selected === i ? -1 : i)}>
            <span>{String(i + 1).padStart(2, '0')}</span>{subject}<Plus size={19} />
          </button></h3>
          <div className="answer" aria-hidden={selected !== i} id={'study-' + i}>
            <div><p>{detail}</p></div>
          </div>
        </div>)}</div>
      </div>
    </div>
  </section>
}

export function Experience() {
  const [selected, setSelected] = useState(0)
  const entry = timeline[selected]
  const panel = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!panel.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const animation = animate(panel.current, {
      transform: ['translateY(22px) scale(.975)', 'translateY(0) scale(1)'],
      opacity: [0.35, 1],
      clipPath: ['inset(0 0 25% 0 round 20px)', 'inset(0 0 0% 0 round 20px)'],
    }, { duration: .55, ease: 'easeOut' })
    return () => animation.cancel()
  }, [selected])
  function navigate(key: string, i: number) {
    const id = key === 'Home' ? 0 : key === 'End' ? timeline.length - 1
      : key === 'ArrowDown' || key === 'ArrowRight' ? (i + 1) % timeline.length
      : (i - 1 + timeline.length) % timeline.length
    setSelected(id)
    document.getElementById('year-' + id)?.focus()
  }
  return <section id="experience" className="section">
    <div className="wrap">
      <SectionTitle label="Experience" index="05">Education &amp; <em>experience.</em></SectionTitle>
      <div className="timeline">
        <div role="tablist" aria-label="Career and project dates" className="year-list">
        {timeline.map((date, i) => <button role="tab" key={date.label} id={'year-' + i} type="button" tabIndex={selected === i ? 0 : -1}
            aria-controls="timeline-detail" aria-selected={selected === i} onClick={() => setSelected(i)}
            onKeyDown={event => {
              if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(event.key)) {
                event.preventDefault()
                navigate(event.key, i)
              }
            }}>
            <span>{date.label}</span>{date.display}
          </button>)}
        </div>
        <div role="tabpanel" id="timeline-detail" aria-labelledby={'year-' + selected}>
          <div className="timeline-copy" ref={panel}>
            <div className="timeline-copy-surface">
              <span className="eyebrow">{entry.label} · {entry.display}</span>
              <div className="timeline-copy-content" key={selected}>
                <h3>{entry.title.split(' · ')[0]}</h3>
                {entry.title.includes(' · ') && <p className="timeline-company">{entry.title.split(' · ').slice(1).join(' · ')}</p>}
                <p>{entry.text}</p>
                <a className="text-link" href={entry.link}>{entry.action} <ArrowUpRight size={17} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
}

export function Achievements() {
  const icons = { briefcase: BriefcaseBusiness, bank: Building2, team: Users }
  return <section className="section" id="achievements">
    <div className="wrap">
      <SectionTitle index="06" label="Achievements">Proud <em>moments.</em></SectionTitle>
      <div className="metrics">
        {milestones.map(({ title, value, text, link, icon }) => {
          const Icon = icons[icon as keyof typeof icons] ?? BriefcaseBusiness
          return <a href={link} key={title} className="metric">
            <span className="metric-icons"><Icon size={30} strokeWidth={1.6} /><ArrowUpRight size={22} /></span>
            <strong data-total={value} aria-label={String(value)}>{value}</strong>
            <h3>{title}</h3><p>{text}</p>
          </a>
        })}
      </div>
    </div>
  </section>
}

export function Contact() {
  return <footer id="contact" className="closing footer--dark ground-inverse" data-moment="line-carries-colour">
    <div className="wrap">
      <div className="closing__cta close--type">
        <SectionTitle index="07" label="Contact">Let’s <em>talk.</em></SectionTitle>
        <p>{person.contactText}</p>
        <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(person.email)}`}
          target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--xl">
          Email me <ArrowUpRight />
        </a>
      </div>
      <div className="end">
        <div className="end-links">
          <span>{person.name}</span>
          <a className="text-link" href={person.github}>GitHub <ArrowUpRight size={18} /></a>
          <a className="text-link" href={person.linkedin}>LinkedIn <ArrowUpRight size={18} /></a>
          <a className="text-link" href="#top">Back to top <ArrowUp size={18} /></a>
        </div>
        <div className="credits-row"><span>© 2026 {person.name}</span><a href="/assets/icons/icons-credits.json">Product names and logos are trademarks of their owners.</a></div>
      </div>
    </div>
  </footer>
}
