import { useEffect, useRef } from 'react'
import { FlaskConical } from 'lucide-react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Button from './components/Button.jsx'
import { DEMO_MODE } from './config/environment.js'
import Home from './pages/Home.jsx'
import Prediction from './pages/Prediction.jsx'
import About from './pages/About.jsx'

function RouteAccessibility() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)
  useEffect(() => {
    const title =
      { '/': 'Home', '/predict': 'Prediction', '/about': 'About' }[pathname] ??
      'Page not found'
    document.title = `${title} | Breast Tumor Classification System`
    if (previous.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
    previous.current = pathname
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteAccessibility />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      {DEMO_MODE && (
        <div className="demo-banner">
          <div className="container">
            <FlaskConical size={19} aria-hidden="true" />
            <strong>Demo Mode — No Real Model Prediction</strong>
            <span>Static interface previews only.</span>
          </div>
        </div>
      )}
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/predict" element={<Prediction />} />
          <Route path="/about" element={<About />} />
          <Route
            path="*"
            element={
              <div className="container not-found">
                <span className="section-kicker">Page not found</span>
                <h1>Let's get you back on track.</h1>
                <p>This page is not part of the project.</p>
                <Button to="/">Return home</Button>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
