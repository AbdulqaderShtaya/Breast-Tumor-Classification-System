import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Check, ClipboardList, Info, ScanLine } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DEMO_MODE } from '../config/environment.js'
import { FEATURES, FEATURE_GROUPS } from '../config/features.js'
import Card from '../components/Card.jsx'
import MedicalDisclaimer from '../components/MedicalDisclaimer.jsx'
import PredictionForm from '../components/PredictionForm.jsx'
import PredictionResult from '../components/PredictionResult.jsx'
import {
  PredictionApiError,
  requestPrediction,
} from '../services/predictionApi.js'

const DemoControls = DEMO_MODE
  ? lazy(() => import('../demo/DemoControls.jsx'))
  : null

export default function Prediction() {
  const [state, setState] = useState({ status: 'idle' })
  const [formVersion, setFormVersion] = useState(0)
  const [scenario, setScenario] = useState('benign')
  const controllerRef = useRef(null)
  const busy = useRef(false)
  const lastValues = useRef(null)
  useEffect(() => () => controllerRef.current?.abort(), [])

  async function predict(values) {
    if (busy.current) return
    busy.current = true
    const controller = new AbortController()
    controllerRef.current = controller
    lastValues.current = values
    setState({ status: 'loading' })
    try {
      let data
      if (DEMO_MODE) {
        const { previewPrediction } =
          await import('../demo/predictionFixtures.js')
        data = await previewPrediction(scenario, { signal: controller.signal })
      } else {
        data = await requestPrediction(values, { signal: controller.signal })
      }
      if (!controller.signal.aborted) setState({ status: 'success', data })
    } catch (error) {
      if (!controller.signal.aborted && error.code !== 'cancelled') {
        setState({
          status: 'error',
          error:
            error instanceof PredictionApiError
              ? error
              : new PredictionApiError(
                  'api',
                  'The request could not be completed. Please try again.',
                ),
        })
      }
    } finally {
      busy.current = false
      controllerRef.current = null
    }
  }

  function clearResult() {
    if (!busy.current) setState({ status: 'idle' })
  }
  function newPrediction() {
    if (busy.current) return
    lastValues.current = null
    setState({ status: 'idle' })
    setFormVersion((version) => version + 1)
    requestAnimationFrame(() =>
      document.querySelector('.prediction-form-card input')?.focus(),
    )
  }

  return (
    <div className="container prediction-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Prediction</span>
      </nav>
      <div className="page-intro">
        <div>
          <span className="eyebrow">
            <ScanLine size={15} aria-hidden="true" />
            Prediction workspace
          </span>
          <h1>A measurement at a time.</h1>
          <p>
            Enter the numeric values from a tumor measurement record.
            <br className="desktop-break" /> We will guide you through all{' '}
            {FEATURE_GROUPS.length} feature groups.
          </p>
        </div>
        <span className="intro-badge">
          <ClipboardList size={18} aria-hidden="true" />
          {FEATURES.length} required measurements
        </span>
      </div>
      {DEMO_MODE && (
        <Suspense fallback={<p>Loading demo controls…</p>}>
          <DemoControls
            value={scenario}
            disabled={state.status === 'loading'}
            onChange={(value) => {
              setScenario(value)
              clearResult()
            }}
          />
        </Suspense>
      )}
      <div className="workspace-layout">
        <PredictionForm
          key={formVersion}
          isLoading={state.status === 'loading'}
          onPredict={predict}
          onEdit={clearResult}
          onValidationError={() => setState({ status: 'invalid' })}
        />
        <aside
          className="workspace-sidebar"
          aria-label="Classification result and guidance"
        >
          <PredictionResult
            state={state}
            demoMode={DEMO_MODE}
            onNewPrediction={newPrediction}
            onRetry={() => lastValues.current && predict(lastValues.current)}
          />
          <Card className="guidance-card">
            <div className="guidance-card__heading">
              <Info size={20} aria-hidden="true" />
              <h2>Before you begin</h2>
            </div>
            <ul>
              <li>
                <Check size={17} aria-hidden="true" />
                <span>
                  <strong>Use measurement records</strong>Values should come
                  from a structured tumor measurement record.
                </span>
              </li>
              <li>
                <Check size={17} aria-hidden="true" />
                <span>
                  <strong>Decimals are welcome</strong>Enter values as recorded.
                  No manual scaling is needed.
                </span>
              </li>
              <li>
                <Check size={17} aria-hidden="true" />
                <span>
                  <strong>Keep personal details out</strong>The form does not
                  need names, IDs, or diagnosis labels.
                </span>
              </li>
            </ul>
            <div className="guidance-note">
              Inputs are kept in this page's memory and are sent only when you
              submit. They are not saved to browser storage.
            </div>
          </Card>
        </aside>
      </div>
      <div className="disclaimer-section">
        <MedicalDisclaimer compact />
      </div>
    </div>
  )
}
