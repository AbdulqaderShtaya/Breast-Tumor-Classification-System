import { Cpu, FlaskConical, ScanLine } from 'lucide-react'
import Button from './Button.jsx'

function MeasurementIllustration() {
  return (
    <div className="measurement-illustration">
      <svg
        viewBox="0 0 400 272"
        role="img"
        aria-labelledby="cell-illustration-title"
      >
        <title id="cell-illustration-title">
          Abstract illustration of a cell nucleus and its measurements
        </title>
        <defs>
          <pattern
            id="measurement-grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="#cfdee8" />
          </pattern>
        </defs>
        <rect width="400" height="272" fill="url(#measurement-grid)" />
        <circle
          cx="201"
          cy="134"
          r="101"
          fill="none"
          stroke="#d8e8ee"
          strokeDasharray="4 6"
        />
        <path
          d="M139 61C173 43 232 53 263 85C296 120 280 170 252 198C227 222 171 220 136 190C107 165 102 108 121 82C126 73 130 67 139 61Z"
          fill="#e0f1f2"
          stroke="#298c99"
          strokeWidth="2"
        />
        <path
          d="M168 92C189 76 222 84 239 104C257 126 246 157 226 174C204 192 179 179 161 160C146 143 149 110 168 92Z"
          fill="#b9dce2"
          stroke="#5aadb8"
          strokeWidth="1.5"
        />
        <path
          d="M189 112C204 105 218 113 222 127C226 143 213 154 199 150C183 146 179 122 189 112Z"
          fill="#7cbcc9"
        />
        <circle cx="201" cy="134" r="3" fill="#126a8b" />
        <path
          d="M201 134H279M279 128V140M201 128V140"
          stroke="#126a8b"
          strokeWidth="1.6"
        />
        <path
          d="M128 80L83 58H44M261 192L306 220H360"
          fill="none"
          stroke="#5b8ca2"
          strokeWidth="1.2"
        />
        <circle cx="128" cy="80" r="3" fill="#5b8ca2" />
        <circle cx="261" cy="192" r="3" fill="#5b8ca2" />
        <text x="44" y="46" fontSize="12" fill="#48687c" fontFamily="inherit">
          NUCLEUS CONTOUR
        </text>
        <text x="224" y="122" fontSize="12" fill="#176d88" fontFamily="inherit">
          radius
        </text>
        <text x="305" y="240" fontSize="12" fill="#48687c" fontFamily="inherit">
          MORPHOLOGY
        </text>
        <path
          d="M25 24H43M25 24V42M375 24H357M375 24V42M25 248H43M25 248V230M375 248H357M375 248V230"
          stroke="#9ebfce"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="hero container" aria-labelledby="home-title">
      <div className="hero__copy">
        <span className="eyebrow">
          <FlaskConical size={15} aria-hidden="true" />
          An educational AI project
        </span>
        <h1 id="home-title">
          Understanding patterns.
          <br />
          <span>Exploring possibilities.</span>
        </h1>
        <p className="hero__description">
          Explore breast tumor classification through machine learning. Turn
          structured tumor measurements into an understandable educational model
          result.
        </p>
        <div className="hero__actions">
          <Button to="/predict" icon={ScanLine}>
            Start prediction
          </Button>
          <Button to="/about" variant="secondary">
            Explore the project
          </Button>
        </div>
        <p className="hero__note">
          Logistic Regression · 30 measurements · Two classifications
        </p>
      </div>
      <div
        className="hero-visual"
        aria-label="Overview of the classification workflow"
      >
        <div className="hero-visual__header">
          <span className="icon-box">
            <ScanLine size={20} aria-hidden="true" />
          </span>
          <div>
            <strong>A closer look at the data</strong>
            <span>Breast tumor measurements</span>
          </div>
          <span className="tag">Overview</span>
        </div>
        <MeasurementIllustration />
        <div className="hero-visual__groups">
          <span>Mean</span>
          <span>Standard error</span>
          <span>Worst</span>
        </div>
        <div className="hero-visual__footer">
          <span className="icon-box icon-box--teal">
            <Cpu size={21} aria-hidden="true" />
          </span>
          <div>
            <strong>One model. A structured approach.</strong>
            <span>Logistic Regression classification</span>
          </div>
        </div>
      </div>
    </section>
  )
}
