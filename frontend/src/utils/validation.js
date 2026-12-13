import { FEATURES } from '../config/features.js'

const decimalNumber = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/

/** Validate raw inputs and return numbers without scaling or preprocessing. */
export function validateFeatures(values, schema = FEATURES) {
  const errors = {}
  const features = {}

  for (const feature of schema) {
    const raw = values?.[feature.name]
    const empty = raw == null || (typeof raw === 'string' && raw.trim() === '')
    if (empty) {
      if (feature.validation.required)
        errors[feature.name] =
          `Enter a value for ${feature.label.toLowerCase()}.`
      continue
    }

    const isNumber = typeof raw === 'number'
    const isDecimal = typeof raw === 'string' && decimalNumber.test(raw.trim())
    const number = isNumber || isDecimal ? Number(raw) : NaN
    if (!Number.isFinite(number)) {
      errors[feature.name] = 'Enter a finite number. Decimals are accepted.'
      continue
    }

    // No medical limits or transformations: forward the raw numeric value.
    features[feature.name] = number
  }

  return { isValid: Object.keys(errors).length === 0, errors, features }
}

export function completedFeatureCount(values, schema = FEATURES) {
  return Object.keys(validateFeatures(values, schema).features).length
}
