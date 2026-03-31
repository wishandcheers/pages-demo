import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Features from './pages/Features'
import EdgeInfo from './pages/EdgeInfo'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <div className="app">
      <header>
        <nav>
          <NavLink to="/" className="logo">CF Pages Demo</NavLink>
          <div className="nav-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/features">Features</NavLink>
            <NavLink to="/edge">Edge Info</NavLink>
          </div>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/edge" element={<EdgeInfo />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer>
        <p>Built with Vite + React &middot; Deployed on Cloudflare Pages</p>
      </footer>
    </div>
  )
}
