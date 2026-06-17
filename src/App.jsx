import { content } from './content.js'
import ScrollProgress from './components/layout/ScrollProgress.jsx'
import Nav from './components/layout/Nav.jsx'
import Marquee from './components/ui/Marquee.jsx'
import Hero from './components/sections/Hero.jsx'
import About from './components/sections/About.jsx'
import Stats from './components/sections/Stats.jsx'
import Experience from './components/sections/Experience.jsx'
import Projects from './components/sections/Projects.jsx'
import Skills from './components/sections/Skills.jsx'
import Education from './components/sections/Education.jsx'
import Contact from './components/sections/Contact.jsx'

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Nav content={content} />
      <main>
        <Hero content={content} />
        <Marquee items={content.marquee} />
        <About content={content} />
        <Stats content={content} />
        <Experience content={content} />
        <Projects content={content} />
        <Skills content={content} />
        <Education content={content} />
        <Contact content={content} />
      </main>
    </>
  )
}
