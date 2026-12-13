import {
  Binary,
  Braces,
  Code2,
  Database,
  FlaskConical,
  GraduationCap,
  Layers3,
  Network,
  Server,
  Users,
} from 'lucide-react'
import Card from '../components/Card.jsx'
import Button from '../components/Button.jsx'
import MedicalDisclaimer from '../components/MedicalDisclaimer.jsx'

const team = [
  {
    name: 'Abdulqader Ishtayeh',
    initials: 'AI',
    role: 'Frontend Development',
    description:
      'The interface, feature configuration, form validation, and API communication.',
    icon: Code2,
  },
  {
    name: 'Ahmad Hannani',
    initials: 'AH',
    role: 'Data Analysis & Machine Learning',
    description:
      'Data exploration, preprocessing, training, evaluation, and the saved model.',
    icon: Network,
  },
  {
    name: 'Baraa',
    initials: 'B',
    role: 'Backend & System Integration',
    description:
      'The Flask API, model loading, validation, and complete system integration.',
    icon: Server,
  },
]

export default function About() {
  return (
    <div className="container about-page">
      <header className="about-header">
        <span className="eyebrow">
          <GraduationCap size={16} aria-hidden="true" />
          An-Najah National University
        </span>
        <h1>
          A practical project.
          <br />
          <span>A shared learning experience.</span>
        </h1>
        <p>
          Breast Tumor Classification System brings data science and web
          development together for the Fundamentals of Artificial Intelligence
          course.
        </p>
      </header>
      <section className="about-overview" aria-labelledby="objective-title">
        <div>
          <span className="section-kicker">Our objective</span>
          <h2 id="objective-title">
            Make the machine learning workflow understandable.
          </h2>
          <p>
            We are building an educational application that accepts numeric
            tumor measurements and displays a Benign or Malignant classification
            from a saved Logistic Regression pipeline.
          </p>
          <p>
            The focus is a clear, reproducible journey: understand the data,
            prevent leakage, evaluate honestly, and connect the final model to
            an accessible web interface.
          </p>
          <Button to="/predict" variant="secondary">
            Explore the measurement form
          </Button>
        </div>
        <Card className="model-explainer">
          <span className="icon-box icon-box--teal">
            <Binary size={26} aria-hidden="true" />
          </span>
          <span className="section-kicker">The model approach</span>
          <h3>Why Logistic Regression?</h3>
          <p>
            Logistic Regression learns how input measurements relate to one of
            two classes. A fitted model estimates class probabilities, which are
            used to return a classification.
          </p>
          <div className="model-flow">
            <span>Measurements</span>
            <span>Saved pipeline</span>
            <span>Class label</span>
          </div>
          <p className="small-copy">
            Preprocessing and prediction belong to the Python pipeline. The
            browser collects and validates the raw measurements.
          </p>
        </Card>
      </section>
      <section className="about-dataset" aria-labelledby="dataset-title">
        <div className="dataset-content">
          <span className="section-kicker">The provisional dataset</span>
          <h2 id="dataset-title">
            Small enough to explore.
            <br />
            Structured enough to learn.
          </h2>
          <p>
            Our supplied CSV matches the public Breast Cancer Wisconsin
            (Diagnostic) dataset from UCI. Its features describe cell nuclei
            measured from digitized fine needle aspirate images.
          </p>
          <div className="dataset-tags">
            <span>Mean measurements</span>
            <span>Standard error</span>
            <span>Worst measurements</span>
          </div>
          <a
            className="text-link"
            href="https://archive.ics.uci.edu/dataset/17/breast+cancer+wisconsin+diagnostic"
            target="_blank"
            rel="noreferrer"
          >
            View the UCI dataset
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <dl className="dataset-numbers">
          <div>
            <dt>Measurement records</dt>
            <dd>569</dd>
          </div>
          <div>
            <dt>Numeric features</dt>
            <dd>30</dd>
          </div>
          <div>
            <dt>Benign records</dt>
            <dd>357</dd>
          </div>
          <div>
            <dt>Malignant records</dt>
            <dd>212</dd>
          </div>
        </dl>
      </section>
      <section className="page-section" aria-labelledby="stack-title">
        <div className="section-heading">
          <span className="section-kicker">A focused technology stack</span>
          <h2 id="stack-title">Each part has a clear purpose.</h2>
        </div>
        <div className="technology-grid">
          {[
            {
              icon: Braces,
              title: 'React & Vite',
              text: 'Reusable components, fast development, and a responsive browser interface.',
            },
            {
              icon: Server,
              title: 'Flask & Fetch',
              text: 'A JSON API contract connecting the interface to the Python backend.',
            },
            {
              icon: Database,
              title: 'Python & Scikit-learn',
              text: 'Data exploration, training-only preprocessing, and Logistic Regression.',
            },
            {
              icon: Layers3,
              title: 'Joblib pipeline',
              text: 'The complete fitted pipeline, saved for inference without retraining.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <Card className="technology-card" key={title}>
              <Icon size={25} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </Card>
          ))}
        </div>
      </section>
      <section className="team-section" aria-labelledby="team-title">
        <div className="section-heading">
          <span className="section-kicker">
            <Users size={15} aria-hidden="true" />
            Our team
          </span>
          <h2 id="team-title">Three roles. One connected system.</h2>
        </div>
        <div className="team-grid">
          {team.map(({ name, initials, role, description, icon: Icon }) => (
            <Card className="team-card" key={name}>
              <span className="team-avatar" aria-hidden="true">
                {initials}
              </span>
              <h3>{name}</h3>
              <p className="team-role">{role}</p>
              <p>{description}</p>
              <Icon size={21} aria-hidden="true" />
            </Card>
          ))}
        </div>
      </section>
      <section className="limitations-card" aria-labelledby="limitations-title">
        <span className="icon-box">
          <FlaskConical size={25} aria-hidden="true" />
        </span>
        <div>
          <span className="section-kicker">Keeping the scope clear</span>
          <h2 id="limitations-title">An educational model has limitations.</h2>
          <ul>
            <li>
              The dataset is provisional and may change after the team's final
              review.
            </li>
            <li>
              The model has not been clinically validated. No accuracy or
              diagnostic performance is claimed here.
            </li>
            <li>
              The final model inputs and prediction API must be confirmed with
              the ML and backend teams.
            </li>
            <li>
              The frontend is ready for integration; a real result requires the
              backend and fitted pipeline.
            </li>
          </ul>
        </div>
      </section>
      <div className="disclaimer-section">
        <MedicalDisclaimer />
      </div>
      <p className="source-note">
        Terminology references:{' '}
        <a
          href="https://www.cancer.gov/publications/dictionaries/cancer-terms/def/benign"
          target="_blank"
          rel="noreferrer"
        >
          NCI: Benign<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <span aria-hidden="true"> · </span>
        <a
          href="https://www.cancer.gov/publications/dictionaries/cancer-terms/def/malignant"
          target="_blank"
          rel="noreferrer"
        >
          NCI: Malignant<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    </div>
  )
}
