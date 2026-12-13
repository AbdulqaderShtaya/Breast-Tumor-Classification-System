// Static UI fixtures only. This module does not analyze measurements.
// It is loaded only when VITE_DEMO_MODE=true; production API code is separate.
import { PredictionApiError } from '../services/predictionApi.js'

export const DEMO_SCENARIOS = [
  { value: 'benign', label: 'Benign appearance' },
  { value: 'malignant', label: 'Malignant appearance' },
  { value: 'unavailable', label: 'Service unavailable' },
  { value: 'api-error', label: 'API error' },
]

const fixtures = {
  benign: { prediction: 'Benign' },
  malignant: { prediction: 'Malignant', probability: 0.82 },
}

export async function previewPrediction(scenario, { signal } = {}) {
  // A fixed delay makes the waiting state visible. It is not model processing.
  await new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new PredictionApiError('cancelled', 'Preview cancelled.'))
      return
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', cancel)
      resolve()
    }, 900)
    const cancel = () => {
      clearTimeout(timer)
      reject(new PredictionApiError('cancelled', 'Preview cancelled.'))
    }
    signal?.addEventListener('abort', cancel, { once: true })
  })
  if (scenario === 'unavailable')
    throw new PredictionApiError(
      'unavailable',
      'Demonstration of an unavailable prediction service. No API request was sent.',
    )
  if (scenario === 'api-error')
    throw new PredictionApiError(
      'api',
      'Demonstration of an API error. No API request was sent.',
    )
  return { ...(fixtures[scenario] ?? fixtures.benign) }
}
