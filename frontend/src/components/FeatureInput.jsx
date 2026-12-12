import { featureInputId } from '../config/features.js'
import { SAMPLE_FEATURES } from '../config/sampleData.js'

export default function FeatureInput({
  feature,
  value,
  error,
  onChange,
  onBlur,
}) {
  const id = featureInputId(feature.name)
  return (
    <div className={`feature-input ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{feature.label}</label>
      <input
        id={id}
        name={feature.name}
        type={feature.inputType}
        inputMode="decimal"
        step={feature.step}
        required={feature.validation.required}
        value={value ?? ''}
        placeholder={`e.g. ${SAMPLE_FEATURES[feature.name] ?? '0.01'}`}
        onChange={(event) => onChange(feature.name, event.target.value)}
        onBlur={() => onBlur(feature)}
        aria-invalid={Boolean(error)}
        aria-describedby={`${id}-description${error ? ` ${id}-error` : ''}`}
        autoComplete="off"
      />
      <p className="field-description" id={`${id}-description`}>
        {feature.description}
      </p>
      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}
