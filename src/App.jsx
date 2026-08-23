import BootSplash from './components/BootSplash'
import ScrollProgress from './components/ScrollProgress'
import GridBackdrop from './components/GridBackdrop'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import SkillsMatrix from './components/SkillsMatrix'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import VisitorLog from './components/VisitorLog'
import Footer from './components/Footer'
import useTimeOnPageTracking from './hooks/useTimeOnPageTracking'

export default function App() {
  useTimeOnPageTracking()

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BootSplash />
      <ScrollProgress />
      <GridBackdrop />
      <Nav />
      <main>
        <Hero />
        <About />
        <SkillsMatrix />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <VisitorLog />
      <Footer />
    </div>
  )
}
