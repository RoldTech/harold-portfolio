import { useEffect } from 'react'
import Shell from './components/Shell'
import Hero from './components/Hero'
import NotFound from './components/NotFound'
import ResourcesPage from './components/ResourcesPage'
import { About, Certifications, Contact, Experience, HomeLab, Projects, Skills } from './components/Sections'
import { useRoute } from './useRoute'

const HOME_TITLE = document.title

export default function App() {
  const route = useRoute()

  // page title + scroll position follow the route (home sections are plain #anchors)
  useEffect(() => {
    if (route !== 'home') {
      document.title = route === 'resources' ? 'Cybersecurity Resources | Harold' : 'Page not found | Harold'
      window.scrollTo(0, 0)
      return
    }
    document.title = HOME_TITLE
    const id = window.location.hash.slice(1)
    const el = id && !id.startsWith('/') ? document.getElementById(id) : null
    if (el) el.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
    else window.scrollTo(0, 0)
  }, [route])

  if (route === 'resources') return <ResourcesPage />
  if (route === 'notfound') return <NotFound />

  return (
    <Shell route="home">
      <Hero />
      <About />
      <Certifications />
      <Skills />
      <Experience />
      <Projects />
      <HomeLab />
      <Contact />
    </Shell>
  )
}
