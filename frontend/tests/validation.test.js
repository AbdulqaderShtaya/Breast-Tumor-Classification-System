import test from 'node:test'
import assert from 'node:assert/strict'
import {
  FEATURES,
  FEATURE_GROUPS,
  featuresForGroup,
} from '../src/config/features.js'
import { SAMPLE_FEATURES } from '../src/config/sampleData.js'
import {
  completedFeatureCount,
  validateFeatures,
} from '../src/utils/validation.js'

test('the provisional schema contains 30 distinct features in three groups, with exact CSV names', () => {
  assert.equal(FEATURES.length, 30)
  assert.equal(new Set(FEATURES.map((feature) => feature.name)).size, 30)
  for (const group of FEATURE_GROUPS)
    assert.equal(featuresForGroup(group.id).length, 10)
  assert.ok(FEATURES.some((feature) => feature.name === 'concave points_mean'))
  assert.ok(
    FEATURES.every(
      (feature) => !['id', 'diagnosis', 'Unnamed: 32'].includes(feature.name),
    ),
  )
  assert.deepEqual(
    Object.keys(SAMPLE_FEATURES),
    FEATURES.map((feature) => feature.name),
  )
})

test('blank and whitespace-only inputs are missing, never silently converted to zero', () => {
  for (const value of ['', '  ', undefined, null]) {
    const result = validateFeatures({ ...SAMPLE_FEATURES, radius_mean: value })
    assert.equal(result.isValid, false)
    assert.ok(result.errors.radius_mean)
    assert.equal(Object.hasOwn(result.features, 'radius_mean'), false)
  }
  assert.equal(Object.keys(validateFeatures({}).errors).length, 30)
})

test('decimal, zero, signed, and scientific numeric input stays raw and numeric', () => {
  for (const value of [
    '17.99',
    '0',
    '-2.5',
    '.125',
    '+1.25',
    '1e-3',
    ' 0.25 ',
  ]) {
    const result = validateFeatures({ ...SAMPLE_FEATURES, radius_mean: value })
    assert.equal(result.isValid, true)
    assert.equal(result.features.radius_mean, Number(value))
    assert.equal(typeof result.features.radius_mean, 'number')
  }
})

test('non-finite numbers, non-decimal strings, and other data types are rejected', () => {
  for (const value of [
    NaN,
    Infinity,
    -Infinity,
    'Infinity',
    '1e999',
    'NaN',
    '0x10',
    '1,25',
    'abc',
    true,
    {},
    [],
  ]) {
    assert.equal(
      validateFeatures({ ...SAMPLE_FEATURES, radius_mean: value }).isValid,
      false,
    )
  }
})

test('payload values contain only configured features and never identifiers or targets', () => {
  const result = validateFeatures({
    ...SAMPLE_FEATURES,
    id: 123,
    diagnosis: 'M',
    'Unnamed: 32': null,
  })
  assert.equal(result.isValid, true)
  assert.deepEqual(result.features, { ...SAMPLE_FEATURES })
})

test('completion counts valid fields, and a reduced agreed schema does not require a JSX rewrite', () => {
  assert.equal(completedFeatureCount({}), 0)
  assert.equal(completedFeatureCount(SAMPLE_FEATURES), 30)
  assert.equal(
    completedFeatureCount({ ...SAMPLE_FEATURES, radius_se: 'invalid' }),
    29,
  )
  const selected = FEATURES.slice(0, 2)
  assert.deepEqual(
    validateFeatures({ radius_mean: '1.2', texture_mean: '3.4' }, selected)
      .features,
    { radius_mean: 1.2, texture_mean: 3.4 },
  )
  assert.equal(
    completedFeatureCount(SAMPLE_FEATURES, featuresForGroup('worst')),
    10,
  )
})
