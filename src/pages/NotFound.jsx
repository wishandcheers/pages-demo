import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="hero">
      <h1>404</h1>
      <p className="subtitle">Page not found</p>
      <Link to="/" className="btn">Go Home</Link>
    </section>
  )
}
