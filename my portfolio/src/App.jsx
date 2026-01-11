import { useState, useEffect } from 'react'
import Navbar from './component/Navbar'
import ScrollProgress from './component/ScrollProgress'
import BackToTop from './component/BackToTop'
import ThemeToggle from './component/ThemeToggle'
import FloatingElements from './component/FloatingElements'
import Hero from './component/Hero'
import About from './component/About'
import Skills from './component/Skills'
import Projects from './component/Projects'
import Contact from './component/Contact'
import Footer from './component/Footer'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="App">
      <FloatingElements />
      <ScrollProgress />
      <Navbar />
      <ThemeToggle />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App