import { ArrowDownRight } from 'lucide-react'
import { Intro } from '../components/Intro'
import { person } from '../data/portfolio'

export function Hero() {
  return <section id="home" className="hero hero--film" data-enter="" aria-labelledby="hero-h">
    <div className="wrap">
      <div className="hero-text hero__in">
        <div className="name-mask" aria-hidden="true">
          <svg viewBox="0 0 1200 280" preserveAspectRatio="none">
            <text x="3" y="273" textLength="1185" lengthAdjust="spacingAndGlyphs">{person.firstName.toUpperCase()}</text>
          </svg>
        </div>
        <Intro />
        <div className="role">
          <p className="eyebrow">{person.name}</p>
          <h1 id="hero-h" data-enter-whole="">Full Stack<br />Developer<span>.</span></h1>
          <p className="role-note">{person.interests}</p>
        </div>
        <a className="btn btn--primary see-work" href="#work">See my work <ArrowDownRight size={19} /></a>
      </div>
    </div>
  </section>
}
