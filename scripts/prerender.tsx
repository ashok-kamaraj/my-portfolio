import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { App } from '../src/App'
import { projects } from '../src/data/portfolio'

const template = readFileSync('dist/index.html', 'utf8')
function render(path: string, title?: string) {
  const markup = renderToString(<StaticRouter location={path}><App /></StaticRouter>)
  const html = template.replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>')
  mkdirSync('dist' + path, { recursive: true })
  writeFileSync('dist' + path + 'index.html', title ? html.replaceAll('Ashok Kamaraj | Full Stack Developer', title) : html)
}

render('/')
for (const project of projects) render('/projects/' + project.slug + '/', project.name + ' | Ashok Kamaraj')
