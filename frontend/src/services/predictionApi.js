import { API_BASE_URL } from '../config/environment.js'
import { validateFeatures } from '../utils/validation.js'

export class PredictionApiError extends Error {
  constructor(code, message, fields = {}) {
    super(message)
    this.name = 'PredictionApiError'
    this.code = code
    this.fields = fields
  }
}

export function validatePredictionResponse(body) {
  if (
    !body ||
    Array.isArray(body) ||
    !['Benign', 'Malignant'].includes(body.prediction)
  ) {
    throw new PredictionApiError(
      'invalid-response',
      'The service returned an unexpected result. Please contact the project team.',
    )
  }

  const result = { prediction: body.prediction }
  if (Object.hasOwn(body, 'probability')) {
    if (
      typeof body.probability !== 'number' ||
      !Number.isFinite(body.probability) ||
      body.probability < 0 ||
      body.probability > 1
    ) {
      throw new PredictionApiError(
        'invalid-response',
        'The service returned an invalid probability. No result has been displayed.',
      )
    }
    result.probability = body.probability
  }
  return result
}

/** The real API service never imports demo fixtures or creates predictions. */
export function createPredictionApi({
  baseUrl = API_BASE_URL,
  fetchImpl = globalThis.fetch,
  timeoutMs = 15000,
} = {}) {
  const endpoint = `${baseUrl.trim().replace(/\/+$/, '') || '/api'}/predict`

  return async function predict(values, { signal } = {}) {
    const validated = validateFeatures(values)
    if (!validated.isValid) {
      throw new PredictionApiError(
        'validation',
        'Check the highlighted measurements before continuing.',
        validated.errors,
      )
    }
    if (signal?.aborted)
      throw new PredictionApiError('cancelled', 'Request cancelled.')

    const controller = new AbortController()
    let timedOut = false
    const cancel = () => controller.abort()
    signal?.addEventListener('abort', cancel, { once: true })
    const timer = setTimeout(() => {
      timedOut = true
      controller.abort()
    }, timeoutMs)

    try {
      const response = await fetchImpl(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ features: validated.features }),
        signal: controller.signal,
      })
      const text = await response.text()
      let body
      try {
        body = JSON.parse(text)
      } catch {
        body = null
      }

      if (!response.ok) {
        if (
          [404, 502, 503, 504].includes(response.status) ||
          (response.status === 500 && !text.trim())
        ) {
          throw new PredictionApiError(
            'unavailable',
            'The prediction service is unavailable. Your measurements are still in the form. Please try again when the service is ready.',
          )
        }
        const message =
          typeof body?.error === 'string' && body.error.trim()
            ? body.error.trim().slice(0, 300)
            : 'The service could not process this request. Please try again.'
        throw new PredictionApiError('api', message)
      }

      return validatePredictionResponse(body)
    } catch (error) {
      if (error instanceof PredictionApiError) throw error
      if (controller.signal.aborted) {
        if (!timedOut)
          throw new PredictionApiError('cancelled', 'Request cancelled.')
        throw new PredictionApiError(
          'unavailable',
          'The prediction service took too long to respond. Your measurements are still in the form. Please try again.',
        )
      }
      throw new PredictionApiError(
        'unavailable',
        'We could not reach the prediction service. Check your connection and try again. Your measurements are still in the form.',
      )
    } finally {
      clearTimeout(timer)
      signal?.removeEventListener('abort', cancel)
    }
  }
}

export const requestPrediction = createPredictionApi()
