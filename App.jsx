import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import PremiumRentals from './pages/PremiumRentals'
import NowPlaying from './pages/NowPlaying'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header>
          <h1>Premium Rentals</h1>
          <nav>
            <Link to="/">Rentals</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<PremiumRentals />} />
            <Route path="/play/:title" element={<NowPlaying />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
