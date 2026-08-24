import Navigation from './components/Navigation'
import About from './sections/About'
import Hero from './sections/Hero'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Resume from './sections/Resume'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import './App.css'


function App() {
  return (
    <>
      <Navigation />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Resume />
        <Contact />
        <Footer />
        <Navigation />

      </main>
    </>
  )
}

export default App