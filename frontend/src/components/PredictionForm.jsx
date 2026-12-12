import { useState } from 'react'
import { Check, RotateCcw, ScanLine, TestTubeDiagonal } from 'lucide-react'
import {
  FEATURES,
  FEATURE_GROUPS,
  featuresForGroup,
  featureInputId,
} from '../config/features.js'
import { SAMPLE_FEATURES } from '../config/sampleData.js'
import { completedFeatureCount, validateFeatures } from '../utils/validation.js'
import Button from './Button.jsx'
import Card from './Card.jsx'
import ErrorMessage from './ErrorMessage.jsx'
import FeatureGroup from './FeatureGroup.jsx'
import StepIndicator from './StepIndicator.jsx'

const emptyValues = () =>
  Object.fromEntries(FEATURES.map((feature) => [feature.name, '']))

export default function PredictionForm({
  onPredict,
  onValidationError,
  onEdit,
  isLoading,
}) {
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [activeStep, setActiveStep] = useState(0)
  const [sampleLoaded, setSampleLoaded] = useState(false)
  const completed = completedFeatureCount(values)
  const errorCount = Object.keys(errors).length

  function focusInvalid(nextErrors) {
    const first = FEATURES.find((feature) => nextErrors[feature.name])
    if (!first) return
    setActiveStep(FEATURE_GROUPS.findIndex((group) => group.id === first.group))
    requestAnimationFrame(() =>
      document.getElementById(featureInputId(first.name))?.focus(),
    )
  }

  function changeValue(name, value) {
    setValues((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => {
      const next = { ...previous }
      delete next[name]
      return next
    })
    setSampleLoaded(false)
    onEdit()
  }

  function checkField(feature) {
    const checked = validateFeatures(values, [feature])
    setErrors((previous) => {
      const next = { ...previous }
      delete next[feature.name]
      return { ...next, ...checked.errors }
    })
  }

  function loadSample() {
    setValues(
      Object.fromEntries(
        FEATURES.map((feature) => [
          feature.name,
          SAMPLE_FEATURES[feature.name] == null
            ? ''
            : String(SAMPLE_FEATURES[feature.name]),
        ]),
      ),
    )
    setErrors({})
    setSampleLoaded(true)
    onEdit()
  }

  function reset() {
    setValues(emptyValues())
    setErrors({})
    setActiveStep(0)
    setSampleLoaded(false)
    onEdit()
    requestAnimationFrame(() =>
      document.getElementById(featureInputId(FEATURES[0].name))?.focus(),
    )
  }

  function nextStep() {
    const checked = validateFeatures(
      values,
      featuresForGroup(FEATURE_GROUPS[activeStep].id),
    )
    if (!checked.isValid) {
      setErrors((previous) => ({ ...previous, ...checked.errors }))
      focusInvalid(checked.errors)
      return
    }
    setActiveStep((step) => Math.min(step + 1, FEATURE_GROUPS.length - 1))
  }

  function submit(event) {
    event.preventDefault()
    if (isLoading) return
    const checked = validateFeatures(values)
    setErrors(checked.errors)
    if (!checked.isValid) {
      onValidationError()
      focusInvalid(checked.errors)
      return
    }
    onPredict(checked.features)
  }

  return (
    <Card
      as="section"
      className="prediction-form-card"
      aria-labelledby="measurement-form-title"
    >
      <div className="form-card-header">
        <div>
          <span className="section-kicker">Measurement entry</span>
          <h2 id="measurement-form-title">Tumor measurements</h2>
        </div>
        <span className="tag">{FEATURES.length} inputs</span>
      </div>
      <form
        noValidate
        onSubmit={submit}
        aria-label="Tumor measurement form"
        aria-busy={isLoading}
      >
        <fieldset disabled={isLoading} className="form-controls">
          <legend className="sr-only">Measurement controls</legend>
          <div className="form-tools">
            <Button
              variant="secondary"
              icon={TestTubeDiagonal}
              onClick={loadSample}
            >
              Load sample data
            </Button>
            <Button variant="ghost" icon={RotateCcw} onClick={reset}>
              Reset
            </Button>
          </div>
          {sampleLoaded && (
            <p className="sample-notice" role="status">
              <Check size={16} aria-hidden="true" />
              Verified dataset measurements loaded. No outcome label is
              included.
            </p>
          )}
          <div className="form-progress">
            <div>
              <strong>
                {completed} of {FEATURES.length} measurements
              </strong>
              <span>
                {Math.round((completed / FEATURES.length) * 100)}% complete
              </span>
            </div>
            <progress
              value={completed}
              max={FEATURES.length}
              aria-label="Measurement completion"
            />
          </div>
          <StepIndicator
            activeStep={activeStep}
            values={values}
            onStepChange={setActiveStep}
            disabled={isLoading}
          />
          {errorCount > 0 && (
            <ErrorMessage
              title={`${errorCount} measurement${errorCount === 1 ? '' : 's'} need attention`}
            >
              Enter a valid number in each highlighted field. Other groups may
              also contain errors.
            </ErrorMessage>
          )}
          <FeatureGroup
            group={FEATURE_GROUPS[activeStep]}
            values={values}
            errors={errors}
            onChange={changeValue}
            onBlur={checkField}
          />
          <div className="group-navigation">
            <span>
              Group {activeStep + 1} of {FEATURE_GROUPS.length}
            </span>
            <div>
              <Button
                variant="ghost"
                disabled={activeStep === 0}
                onClick={() => setActiveStep((step) => step - 1)}
              >
                Previous
              </Button>
              <Button
                variant="secondary"
                disabled={activeStep === FEATURE_GROUPS.length - 1}
                onClick={nextStep}
              >
                Next group
              </Button>
            </div>
          </div>
          <Button
            type="submit"
            icon={ScanLine}
            className="predict-button"
            disabled={isLoading}
          >
            {isLoading ? 'Please wait…' : 'Predict classification'}
          </Button>
          <p className="form-footnote">
            Only numeric measurements are submitted. No name or patient ID is
            needed.
          </p>
        </fieldset>
      </form>
    </Card>
  )
}
