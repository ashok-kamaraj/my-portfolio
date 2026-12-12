import { useState } from 'react'
import { Boxes, Braces, CodeXml, Cpu, FlaskConical, Wrench } from 'lucide-react'
import { groups, skills, type Group, type Skill } from '../data/portfolio'
import { SectionTitle } from '../components/SectionTitle'

const symbols: Record<string, typeof Boxes> = { Backend: Boxes, Frontend: CodeXml, Mobile: CodeXml, AI: Cpu, Languages: Braces, Tools: Wrench, Testing: FlaskConical }

function SkillCell({ item, selected, dim, onPreview, onSelect }: {
  item: Skill, selected: boolean, dim: boolean,
  onPreview: (item: Skill | null) => void, onSelect: () => void
}) {
  return <button type="button" aria-pressed={selected} aria-label={item.name + ', ' + item.group}
    className="element" data-dim={dim} data-group={item.group}
    style={{ gridRow: item.row, gridColumn: item.column }}
    onPointerEnter={e => { if (e.pointerType === 'mouse') onPreview(item) }}
    onPointerLeave={() => onPreview(null)} onFocus={() => onPreview(item)} onBlur={() => onPreview(null)}
    onClick={onSelect}>
    <span>{String((item.row - 1) * 8 + item.column).padStart(2, '0')}</span>
    <strong>{item.symbol}</strong>
    <span>{item.name}</span>
  </button>
}

export function Skills() {
  const [group, setGroup] = useState<Group | null>(null)
  const [selected, setSelected] = useState(skills[4])
  const [hovered, setHovered] = useState<Skill | null>(null)
  const current = hovered ?? selected
  const Icon = symbols[current.group]
  function toggleGroup(next: Group) {
    setHovered(null)
    setGroup(group === next ? null : next)
    if (group !== next) setSelected(skills.find(item => item.group === next)!)
  }

  return <section className="section" id="skills">
    <div className="wrap">
      <SectionTitle label="Skills" index="02">The periodic table <em>of my stack.</em></SectionTitle>
      <p className="intro-line">Choose a family to highlight it, or select a tool to see where I use it.</p>
      <div className="families" role="group" aria-label="Highlight a family">
        {groups.map(g => <button key={g} type="button" data-group={g}
          aria-pressed={group === g} onClick={() => toggleGroup(g)}><i />{g}</button>)}
      </div>
      <div className="skills-layout" data-visual="">
        <div className="elements">
          {skills.map(item => <SkillCell key={item.name} item={item} selected={item === selected}
            dim={!!group && group !== item.group} onPreview={setHovered}
            onSelect={() => { setSelected(item); if (group && item.group !== group) setGroup(null) }} />)}
        </div>
        <div className="skill-detail" aria-live="polite" aria-atomic="true">
          <div className="tool-icon" key={current.name}>
            {current.icon ? <img loading="lazy" src={'/assets/icons/' + current.icon + '.svg'} alt="" width="84" height="84" /> : <Icon size={74} strokeWidth={1.4} />}
          </div>
          <div><span className="eyebrow">{current.group}</span>
            <h3>{current.name}</h3><p>{current.detail}</p></div>
        </div>
      </div>
    </div>
  </section>
}
