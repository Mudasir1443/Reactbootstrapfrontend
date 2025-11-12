import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './assets/Components/Navbar'
import Footor from './assets/Components/Footor'
import Home from './assets/Mainfiles/Home'
import About from './assets/Mainfiles/About'
import Contact from './assets/Mainfiles/Contact'
import ShoppingServices from './assets/Mainfiles/Shopping'
import DiningServices from './assets/Mainfiles/Dining'
import  Entertainment from './assets/Mainfiles/Entertainment'
import Parking from './assets/Mainfiles/parking'
import Event from './assets/Mainfiles/Event'


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/ShoppingServices" element={<ShoppingServices />} />
        <Route path="/DiningServices" element={<DiningServices />} />
        <Route path="/Entertainment" element={<Entertainment />} />
        <Route path="/Parking" element={<Parking />} />
        <Route path="/Event" element={<Event />} />
      </Routes>
      <Footor />
    </>
  )
}

export default App
