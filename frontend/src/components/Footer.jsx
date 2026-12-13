import { CodeXml, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from './Brand.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div>
          <Brand />
          <p className="footer-description">
            An academic exploration of machine learning
            <br className="desktop-break" /> and breast tumor classification.
          </p>
        </div>
        <div className="footer-university">
          <GraduationCap size={22} aria-hidden="true" />
          <div>
            An-Najah National University
            <span>Fundamentals of Artificial Intelligence</span>
          </div>
        </div>
        <nav aria-label="Footer navigation">
          <Link to="/about">About this project</Link>
          <a
            href="https://github.com/AbdulqaderShtaya/Breast-Tumor-Classification-System"
            target="_blank"
            rel="noreferrer"
          >
            <CodeXml size={16} aria-hidden="true" />
            Source code<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>Built for learning. Designed with care.</span>
        <span>Educational use only · Not a medical diagnosis</span>
      </div>
    </footer>
  )
}
