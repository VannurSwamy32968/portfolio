import React from 'react'
import PortfolioNavbar from './components/Navbar'
import "./App.css"
import Landing from './components/Landing'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <PortfolioNavbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path='/AboutMe' element={<About/>}/>
          <Route path='/Skills' element={<Skills/>} />
          <Route path="/Projects" element={<Projects/>} />
          <Route path='/Contact' element={<Contact/>} />                            
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
