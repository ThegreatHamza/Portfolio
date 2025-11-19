import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'

function App() {
  return (
    <div className="app">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />

      <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>
        <p>&copy; {new Date().getFullYear()} Hamza Mohamed. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
