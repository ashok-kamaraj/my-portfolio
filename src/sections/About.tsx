import { useState, type PointerEvent } from 'react'
import { ArrowUpRight, RefreshCw, ScanFace } from 'lucide-react'
import { person } from '../data/portfolio'
import { SectionTitle } from '../components/SectionTitle'

function tiltBadge({ currentTarget: badge, pointerType, clientX, clientY }: PointerEvent<HTMLButtonElement>) {
  if (pointerType === 'touch') return
  const rect = badge.getBoundingClientRect()
  const position = (fraction: number) => Math.max(-1, Math.min(1, fraction * 2 - 1)).toFixed(3)
  badge.style.setProperty('--pointer-x', position((clientX - rect.left) / rect.width))
  badge.style.setProperty('--pointer-y', position((clientY - rect.top) / rect.height))
  badge.dataset.tilting = 'true'
}

function releaseBadge({ currentTarget }: PointerEvent<HTMLButtonElement>) {
  delete currentTarget.dataset.tilting
}

function Badge() {
  const [back, setBack] = useState(false)
  return <div className="badge-holder">
    <div className="lanyard" aria-hidden="true"><i /></div>
    <button className="id-badge" type="button" aria-label="Turn over developer ID" aria-pressed={back}
      onPointerEnter={tiltBadge} onPointerMove={tiltBadge}
      onPointerLeave={releaseBadge} onPointerCancel={releaseBadge}
      onClick={() => setBack(!back)}>
      <span className="badge-tilt"><span className="badge-sides">
        <span className="badge-face front" aria-hidden={back}>
          <span className="badge-band"><span className="monogram">{person.initials}</span>Developer ID<ScanFace size={23} /></span>
          <span className="badge-photo">
            <img alt="" loading="lazy" src="/assets/character/editted-photo.png" width="413" height="448" />
          </span>
          <strong>{person.name}</strong>
          <span>{person.role}</span>
          <span className="badge-code"><i /><RefreshCw size={18} /></span>
        </span>
        <span className="badge-face back" aria-hidden={!back}>
          <strong>What I build</strong>
          <span>Responsive web applications</span>
          <span>Interactive websites</span>
          <span>AI-powered platforms</span>
          <span className="signature serif">{person.firstName}</span>
          <span className="badge-code"><i /><RefreshCw size={18} /></span>
        </span>
      </span></span>
    </button>
  </div>
}

export function About() {
  return <section id="about" className="section" data-moment="word-highlight">
    <div className="wrap">
      <div className="bio-grid">
        <div className="bio-copy">
          <SectionTitle label="About" index="01">Hi, I’m <em>{person.firstName}.</em></SectionTitle>
          <p className="mo-wh__text">{person.speech.slice(person.speech.indexOf('I build'))}</p>
          <p>{person.about}</p>
          <a className="btn btn--primary" href={person.github}>View GitHub <ArrowUpRight size={17} /></a>
        </div>
        <Badge />
        <div className="bio-facts">
          <p className="eyebrow">Quick facts</p>
          <dl>{person.facts.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
          <p className="serif">{person.name}</p>
        </div>
      </div>
    </div>
  </section>
}
