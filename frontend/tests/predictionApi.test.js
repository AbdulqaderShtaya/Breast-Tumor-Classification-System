import test from 'node:test'
import assert from 'node:assert/strict'
import {
  createPredictionApi,
  validatePredictionResponse,
} from '../src/services/predictionApi.js'
import { SAMPLE_FEATURES } from '../src/config/sampleData.js'

const jsonResponse = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
const hasCode = (code) => (error) => error.code === code

test('POST sends all 30 raw numeric named features with JSON headers', async () => {
  let observed
  const predict = createPredictionApi({
    fetchImpl: async (url, options) => {
      observed = { url, options }
      return jsonResponse({ prediction: 'Malignant', probability: 0.94 })
    },
  })
  const result = await predict(
    Object.fromEntries(
      Object.entries(SAMPLE_FEATURES).map(([key, value]) => [
        key,
        String(value),
      ]),
    ),
  )
  assert.equal(observed.url, '/api/predict')
  assert.equal(observed.options.method, 'POST')
  assert.equal(observed.options.headers['Content-Type'], 'application/json')
  assert.deepEqual(JSON.parse(observed.options.body), {
    features: { ...SAMPLE_FEATURES },
  })
  assert.deepEqual(result, { prediction: 'Malignant', probability: 0.94 })
})

test('a configurable API root handles trailing slashes and missing optional probability', async () => {
  const predict = createPredictionApi({
    baseUrl: 'https://example.test/api///',
    fetchImpl: async (url) => {
      assert.equal(url, 'https://example.test/api/predict')
      return jsonResponse({ prediction: 'Benign' })
    },
  })
  assert.deepEqual(await predict(SAMPLE_FEATURES), { prediction: 'Benign' })
})

test('missing or non-finite inputs never reach fetch', async () => {
  let calls = 0
  const predict = createPredictionApi({
    fetchImpl: async () => {
      calls += 1
      return jsonResponse({ prediction: 'Benign' })
    },
  })
  await assert.rejects(predict({}), hasCode('validation'))
  await assert.rejects(
    predict({ ...SAMPLE_FEATURES, radius_mean: Infinity }),
    hasCode('validation'),
  )
  assert.equal(calls, 0)
})

test('only the exact agreed labels are accepted', () => {
  for (const body of [
    null,
    [],
    {},
    { prediction: 'benign' },
    { prediction: 1 },
    { prediction: 'Unknown' },
  ]) {
    assert.throws(
      () => validatePredictionResponse(body),
      hasCode('invalid-response'),
    )
  }
})

test('probability is optional, finite, numeric, and bounded between zero and one', () => {
  for (const probability of [0, 0.25, 1])
    assert.equal(
      validatePredictionResponse({ prediction: 'Benign', probability })
        .probability,
      probability,
    )
  for (const probability of [-0.1, 1.1, NaN, Infinity, null, '0.9']) {
    assert.throws(
      () => validatePredictionResponse({ prediction: 'Benign', probability }),
      hasCode('invalid-response'),
    )
  }
})

test('a non-JSON success response is rejected without inventing a prediction', async () => {
  const predict = createPredictionApi({
    fetchImpl: async () => new Response('<html>Error</html>', { status: 200 }),
  })
  await assert.rejects(predict(SAMPLE_FEATURES), hasCode('invalid-response'))
})

test('HTTP API errors preserve a useful server error message', async () => {
  const predict = createPredictionApi({
    fetchImpl: async () =>
      jsonResponse({ error: 'Invalid or missing feature values' }, 400),
  })
  await assert.rejects(
    predict(SAMPLE_FEATURES),
    (error) =>
      error.code === 'api' &&
      error.message === 'Invalid or missing feature values',
  )
})

test('missing endpoints and gateway failures are reported as unavailable', async () => {
  for (const status of [404, 502, 503, 504]) {
    const predict = createPredictionApi({
      fetchImpl: async () => new Response('', { status }),
    })
    await assert.rejects(predict(SAMPLE_FEATURES), hasCode('unavailable'))
  }
  const proxyFailure = createPredictionApi({
    fetchImpl: async () => new Response('', { status: 500 }),
  })
  await assert.rejects(proxyFailure(SAMPLE_FEATURES), hasCode('unavailable'))
})

test('network failure returns a clear error instead of a fixture result', async () => {
  const predict = createPredictionApi({
    fetchImpl: async () => {
      throw new TypeError('Failed to fetch')
    },
  })
  await assert.rejects(predict(SAMPLE_FEATURES), hasCode('unavailable'))
})

test('timeouts and caller cancellation abort requests', async () => {
  const waitingFetch = (_url, options) =>
    new Promise((_resolve, reject) =>
      options.signal.addEventListener(
        'abort',
        () => reject(new DOMException('Aborted', 'AbortError')),
        { once: true },
      ),
    )
  await assert.rejects(
    createPredictionApi({ fetchImpl: waitingFetch, timeoutMs: 10 })(
      SAMPLE_FEATURES,
    ),
    hasCode('unavailable'),
  )
  const controller = new AbortController()
  const request = createPredictionApi({ fetchImpl: waitingFetch })(
    SAMPLE_FEATURES,
    { signal: controller.signal },
  )
  controller.abort()
  await assert.rejects(request, hasCode('cancelled'))
})
