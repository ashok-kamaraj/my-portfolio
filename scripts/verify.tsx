import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { groups, projects, skills } from '../src/data/portfolio'

const routes = ['/', ...projects.map(project => '/projects/' + project.slug + '/')]
const pages = new Map(routes.map(route => [route, readFileSync(join('dist', route, 'index.html'), 'utf8')]))
for (const [route, page] of pages) {
  const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map(match => match[1])
  assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs on ' + route)
  assert.equal(page.match(/<h1\b/g)?.length, 1, 'Missing or duplicate page title on ' + route)
  for (const [, id] of page.matchAll(/aria-(?:controls|describedby|labelledby)="([^"]+)"/g)) {
    assert(ids.includes(id), 'Missing accessible reference ' + id + ' on ' + route)
  }
  for (const [, link] of page.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = new URL(link, 'http://localhost' + route)
    if (url.origin !== 'http://localhost') continue
    const target = pages.get(url.pathname)
    if (target) {
      if (url.hash) assert(target.includes('id="' + url.hash.slice(1) + '"'), 'Broken anchor ' + link)
    } else {
      assert(existsSync(join('dist', url.pathname)), 'Missing asset ' + link)
    }
  }
}
assert.equal(skills.length, new Set(skills.map(item => item.row + '-' + item.column)).size)
for (const { icon } of skills) if (icon) assert(existsSync('dist/assets/icons/' + icon + '.svg'), icon)
for (const group of groups) assert(skills.some(skill => skill.group === group), group)
console.log('Verified', pages.size, 'pages and', skills.length, 'skills, including anchors, ARIA references and local assets.')
