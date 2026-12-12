import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, Terminal } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { projects, person, type Project } from '../data/portfolio'
import { SectionTitle } from '../components/SectionTitle'
import { Header } from '../components/Header'

function Preview({ project }: { project: Project }) {
  return <div className={'preview ' + project.slug} aria-hidden="true" data-visual="">
    {project.slug === 'ai-chatbot' ? (
      <div className="terminal-window">
        <div><Terminal size={17} /> chatbot <span>● ● ●</span></div>
        <code><span>$</span> python -m app.main<br /><br />
          <span>You</span> &nbsp; What is 2 + 2?<br />
          <span>Claude</span> &nbsp;4<br /><br />
          <span>You</span> &nbsp; <i /></code>
      </div>
    ) : project.slug === 'engineering-notes' ? (
      <div className="paper">
        <img loading="lazy" src="/assets/icons/markdown.svg" alt="" width="40" height="26" />
        <b>AI Chatbot<br />Concepts</b>
        <span>01 &nbsp; Cloud APIs</span>
        <span>02 &nbsp; Architecture</span>
        <span>03 &nbsp; Conversation history</span>
      </div>
    ) : (
      <div className="preview-hero"><b>{person.firstName.toUpperCase()}</b>
        <img loading="lazy" src="/assets/character/poster.webp" width="576" height="1280" alt="" />
      </div>
    )}
  </div>
}

function Stack({ project }: { project: Project }) {
  return <ul className="stack flex flex-wrap gap-2">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
}

export function Work() {
  const [selected, setSelected] = useState(0)
  return <section id="work" className="section">
    <div className="wrap">
      <SectionTitle index="03" label="Selected work">Things I’ve <em>built.</em></SectionTitle>
      <div className="projects">
        {projects.map((project, i) => <article key={project.slug} className="card project" data-open={selected === i}>
          <h3>
            <button type="button" aria-expanded={selected === i} aria-controls={project.slug}
              aria-label={project.name} tabIndex={selected === i ? -1 : 0}
              aria-disabled={selected === i} onClick={() => setSelected(i)}>
              <span className="project-number">0{i + 1}</span>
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
                <a className="text-link" href={project.href}>GitHub <ArrowUpRight size={16}/></a>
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
          <a className="btn btn--primary" href={project.href}>View on GitHub <ArrowUpRight size={18}/></a>
          <a className="text-link" href={'/projects/' + next.slug + '/'}>{next.name}<ArrowRight size={18}/></a>
        </div>
      </article>
    </main>
  </>
}
