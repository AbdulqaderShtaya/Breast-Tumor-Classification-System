import FeatureInput from './FeatureInput.jsx'
import { featuresForGroup } from '../config/features.js'

export default function FeatureGroup({
  group,
  values,
  errors,
  onChange,
  onBlur,
}) {
  return (
    <fieldset className="feature-group">
      <legend>{group.label}</legend>
      <p className="feature-group__description">
        {group.description} All fields are required.
      </p>
      <div className="feature-grid">
        {featuresForGroup(group.id).map((feature) => (
          <FeatureInput
            key={feature.name}
            feature={feature}
            value={values[feature.name]}
            error={errors[feature.name]}
            onChange={onChange}
            onBlur={onBlur}
          />
        ))}
      </div>
    </fieldset>
  )
}
