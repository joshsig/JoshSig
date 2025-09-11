import React from 'react'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import ProjectSection from './components/sections/ProjectSection'
import ContactSection from './components/sections/ContactSection'
import NavigationDots from './components/utils/NavigationDots'
import ThemeToggle from './components/utils/ThemeToggle'
import { ThemeProvider } from './contexts/ThemeContext'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <NavigationDots />
        <ThemeToggle />
        <HeroSection />
        <AboutSection />
        <ProjectSection />
        <ContactSection />
      </div>
    </ThemeProvider>
  )
}

export default App