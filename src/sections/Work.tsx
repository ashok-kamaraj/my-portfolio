import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { projects, type Project } from '../data/portfolio'
import { SectionTitle } from '../components/SectionTitle'
import { Header } from '../components/Header'

function Preview({ project }: { project: Project }) {
  return <div className={'preview ' + project.slug} aria-hidden="true" data-visual="">
    <div className="project-visual">
      <span className="project-visual-label">{project.category}</span>
      <strong>{project.name}</strong>
      <span className="project-visual-rule" />
      <span className="project-visual-stack">{project.stack.slice(0, 3).join(' / ')}</span>
    </div>
  </div>
}

function Stack({ project }: { project: Project }) {
  return <ul className="stack flex flex-wrap gap-2">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
}

export function Work() {
  const [selected, setSelected] = useState(0)
  const [direction, setDirection] = useState<'left' | 'right'>('left')
  function selectProject(index: number) {
    setDirection(index > selected ? 'right' : 'left')
    setSelected(index)
  }
  return <section id="work" className="section">
    <div className="wrap">
      <SectionTitle index="03" label="Selected work">Things I’ve <em>built.</em></SectionTitle>
      <div className="projects">
        {projects.map((project, i) => <article key={project.slug} className="card project" data-open={selected === i} data-direction={selected === i ? direction : undefined}>
          <h3>
            <button type="button" aria-expanded={selected === i} aria-controls={project.slug}
              aria-label={project.name} tabIndex={selected === i ? -1 : 0}
              aria-disabled={selected === i} onClick={() => selectProject(i)}>
              <span className="project-number">{String(i + 1).padStart(2, '0')}</span>
              <span className="project-name">{project.name}</span>
              <span className="plus"><Plus size={18} /></span>
            </button>
          </h3>
          <div className="project-content" hidden={selected !== i} id={project.slug}>
            <div className="project-info">
              <span className="project-category">{project.category}</span>
              <strong>{project.name}</strong>
              <p>{project.intro}</p>
              <Stack project={project} />
              <div className="project-links flex items-center flex-wrap gap-4">
                <a className="btn btn--primary" href={'/projects/' + project.slug + '/'}>Read case study <ArrowRight size={17}/></a>
                <a className="text-link" href={project.href}>More details <ArrowUpRight size={16}/></a>
              </div>
            </div>
            <Preview project={project} />
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

export function CaseStudy() {
  const { slug } = useParams()
  const project = projects.find(p => p.slug === slug)
  if (!project) return <main className="wrap case" id="top"><h1>Project unavailable</h1><a href="/#work">See my work</a></main>
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <>
    <Header detail />
    <main id="top" className="wrap case">
      <a className="text-link" href="/#work"><ArrowLeft size={18}/> All projects</a>
      <div className="case-lead">
        <div>
          <p className="project-category">{project.category}</p>
          <h1>{project.name}</h1>
          <p className="intro-line">{project.intro}</p>
          <Stack project={project} />
        </div>
        <Preview project={project} />
      </div>
      <article className="case-copy">
        <h2>The problem</h2><p>{project.challenge}</p>
        <h2>How it works</h2><p>{project.approach}</p>
        <h2>The result</h2><p>{project.result}</p>
        <div className="flex gap-6 flex-wrap items-center">
          <a className="btn btn--primary" href={project.href}>More details <ArrowUpRight size={18}/></a>
          <a className="text-link" href={'/projects/' + next.slug + '/'}>{next.name}<ArrowRight size={18}/></a>
        </div>
      </article>
    </main>
  </>
}
