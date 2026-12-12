import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Work, CaseStudy } from './sections/Work'
import { Learning, Experience, Achievements, Contact } from './sections/Background'
import { usePortfolioMotion } from './motion'

function Home() {
  useEffect(() => {
    // These modules live in public/ and must run after React mounts the page.
    for (const url of ['/assets/motion/motion.js', '/assets/moments/moments.js']) {
      if (document.querySelector('script[src="' + url + '"]')) continue
      const script = document.createElement('script')
      script.type = 'module'
      script.src = url
      document.head.appendChild(script)
    }
  }, [])
  return <>
    <Header />
    <main id="top" tabIndex={-1}>
      <Hero />
      <About />
      <Skills />
      <Work />
      <Learning />
      <Experience />
      <Achievements />
    </main>
    <Contact />
  </>
}

export function App() {
  usePortfolioMotion()
  return <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/index.html" element={<Home />} />
    <Route path="/projects/:slug" element={<CaseStudy />} />
    <Route path="/projects/:slug/index.html" element={<CaseStudy />} />
  </Routes>
}
