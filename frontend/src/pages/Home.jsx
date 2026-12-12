import {
  Binary,
  CircleAlert,
  ClipboardCheck,
  Cpu,
  Database,
  Layers3,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import HeroSection from '../components/HeroSection.jsx'
import Card from '../components/Card.jsx'
import MedicalDisclaimer from '../components/MedicalDisclaimer.jsx'

const steps = [
  {
    icon: SlidersHorizontal,
    title: 'Enter the measurements',
    text: 'Follow three clearly organized groups to enter the numeric features of a tumor measurement record.',
  },
  {
    icon: Cpu,
    title: 'Submit for model analysis',
    text: 'Send the measurements to the prediction service, where the saved model pipeline will process them.',
  },
  {
    icon: ClipboardCheck,
    title: 'Explore the classification',
    text: 'View the returned Benign or Malignant label, with clear context about what a model result means.',
  },
]

export default function Home() {
  return (
    <>
      <HeroSection />
      <section
        className="container dataset-strip"
        aria-label="Provisional dataset overview"
      >
        <div>
          <span className="stat-icon">
            <Database size={23} aria-hidden="true" />
          </span>
          <div>
            <strong>
              569<span>records</span>
            </strong>
            <p>Provisional dataset</p>
          </div>
        </div>
        <div>
          <span className="stat-icon">
            <Layers3 size={23} aria-hidden="true" />
          </span>
          <div>
            <strong>
              30<span>measurements</span>
            </strong>
            <p>Three feature groups</p>
          </div>
        </div>
        <div>
          <span className="stat-icon">
            <Binary size={23} aria-hidden="true" />
          </span>
          <div>
            <strong>
              2<span>classifications</span>
            </strong>
            <p>Benign or Malignant</p>
          </div>
        </div>
      </section>
      <section
        className="container page-section"
        aria-labelledby="how-it-works-title"
      >
        <div className="section-heading">
          <span className="section-kicker">How it works</span>
          <h2 id="how-it-works-title">A guided path through the data.</h2>
          <p>
            Three steps connect structured measurements with an educational
            machine learning result.
          </p>
        </div>
        <ol className="workflow-grid">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <Card as="li" className="workflow-card" key={title}>
              <div className="workflow-card__top">
                <span className="icon-box">
                  <Icon size={25} aria-hidden="true" />
                </span>
                <span>Step {index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </Card>
          ))}
        </ol>
      </section>
      <section
        className="classification-section"
        aria-labelledby="classifications-title"
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-kicker">Understanding the labels</span>
            <h2 id="classifications-title">Two classes. Essential context.</h2>
            <p>
              The model uses two dataset labels. These labels help explain
              classification; they do not replace a clinical assessment.
            </p>
          </div>
          <div className="classification-grid">
            <Card className="classification-card classification-card--benign">
              <span className="icon-box">
                <ShieldCheck size={25} aria-hidden="true" />
              </span>
              <div>
                <span className="section-kicker">Dataset class B</span>
                <h3>Benign</h3>
                <p>
                  The term refers to noncancerous tumors. A Benign model
                  prediction is not a guarantee of being cancer-free.
                </p>
              </div>
            </Card>
            <Card className="classification-card classification-card--malignant">
              <span className="icon-box">
                <CircleAlert size={25} aria-hidden="true" />
              </span>
              <div>
                <span className="section-kicker">Dataset class M</span>
                <h3>Malignant</h3>
                <p>
                  The term refers to cancerous tumors. A Malignant model
                  prediction is not a confirmed medical diagnosis.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
      <div className="container disclaimer-section">
        <MedicalDisclaimer />
      </div>
    </>
  )
}
