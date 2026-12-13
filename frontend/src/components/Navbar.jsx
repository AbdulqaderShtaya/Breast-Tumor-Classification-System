import { useEffect, useRef, useState } from 'react'
import { Menu, ScanLine, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import Brand from './Brand.jsx'
import Button from './Button.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="site-header">
      <div className="container navbar">
        <Brand />
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-controls="primary-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <X size={23} aria-hidden="true" />
          ) : (
            <Menu size={23} aria-hidden="true" />
          )}
        </button>
        <nav
          id="primary-navigation"
          className={`primary-navigation ${open ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          <NavLink to="/" end onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/predict" onClick={() => setOpen(false)}>
            Prediction
          </NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>
            About the project
          </NavLink>
        </nav>
        <Button
          to="/predict"
          icon={ScanLine}
          className="navbar__action"
          onClick={() => setOpen(false)}
        >
          Start prediction
        </Button>
      </div>
    </header>
  )
}
