import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans text-stone-950 antialiased selection:bg-stone-200">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Add placeholders for other routes if needed */}
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
