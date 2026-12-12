import { Check } from 'lucide-react'
import { FEATURE_GROUPS, featuresForGroup } from '../config/features.js'
import { completedFeatureCount } from '../utils/validation.js'

export default function StepIndicator({
  activeStep,
  values,
  onStepChange,
  disabled,
}) {
  return (
    <ol
      className="step-indicator"
      aria-label="Measurement groups"
      style={{ '--step-count': FEATURE_GROUPS.length }}
    >
      {FEATURE_GROUPS.map((group, index) => {
        const schema = featuresForGroup(group.id)
        const count = completedFeatureCount(values, schema)
        const complete = count === schema.length
        return (
          <li key={group.id}>
            <button
              type="button"
              className={`step ${index === activeStep ? 'step--active' : ''} ${complete ? 'step--complete' : ''}`}
              aria-current={index === activeStep ? 'step' : undefined}
              aria-label={`${group.shortLabel}, ${count} of ${schema.length} complete`}
              onClick={() => onStepChange(index)}
              disabled={disabled}
            >
              <span className="step__number">
                {complete ? <Check size={16} aria-hidden="true" /> : index + 1}
              </span>
              <span>
                <strong>{group.shortLabel}</strong>
                <small>
                  {count}/{schema.length} completed
                </small>
              </span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}
