// Keep these names identical to the provisional CSV, including spaces.
// Ahmad can replace this configuration with the final agreed model inputs.
const groupDefinitions = [
  {
    id: 'mean',
    label: 'Mean measurements',
    shortLabel: 'Mean',
    description: 'The average values measured across the cell nuclei.',
  },
  {
    id: 'se',
    label: 'Standard error',
    shortLabel: 'Standard error',
    description: 'The standard error recorded for each measurement.',
  },
  {
    id: 'worst',
    label: 'Worst measurements',
    shortLabel: 'Worst',
    description:
      'The average of the three largest values for each measurement.',
  },
]

const measurements = [
  ['radius', 'Radius', 'Distance from the center to the nucleus boundary.'],
  ['texture', 'Texture', 'Variation in the image gray-scale values.'],
  ['perimeter', 'Perimeter', 'The length of the nucleus boundary.'],
  ['area', 'Area', 'The area of the nucleus region.'],
  ['smoothness', 'Smoothness', 'Local variation in the radius lengths.'],
  ['compactness', 'Compactness', 'A measure relating perimeter to area.'],
  ['concavity', 'Concavity', 'The depth of inward curves along the contour.'],
  [
    'concave points',
    'Concave points',
    'Concave portions along the nucleus contour.',
  ],
  ['symmetry', 'Symmetry', 'The symmetry of the nucleus shape.'],
  [
    'fractal_dimension',
    'Fractal dimension',
    'The complexity of the nucleus boundary.',
  ],
]

// null keeps all provisional inputs. After team agreement, set this to an
// array of exact names, such as ['radius_mean', 'texture_mean'].
export const SELECTED_FEATURE_NAMES = null

const allFeatures = groupDefinitions.flatMap((group) =>
  measurements.map(([key, label, description]) => ({
    name: `${key}_${group.id}`,
    label,
    group: group.id,
    description,
    inputType: 'number',
    step: 'any',
    validation: { required: true, finite: true },
  })),
)

export const FEATURES =
  SELECTED_FEATURE_NAMES === null
    ? allFeatures
    : allFeatures.filter((feature) =>
        SELECTED_FEATURE_NAMES.includes(feature.name),
      )

if (
  !FEATURES.length ||
  SELECTED_FEATURE_NAMES?.some(
    (name) => !allFeatures.some((feature) => feature.name === name),
  )
) {
  throw new Error('Configure at least one known measurement in features.js.')
}

export const FEATURE_GROUPS = groupDefinitions.filter((group) =>
  FEATURES.some((feature) => feature.group === group.id),
)

export const featuresForGroup = (groupId) =>
  FEATURES.filter((feature) => feature.group === groupId)
export const featureInputId = (name) => `feature-${name.replaceAll(' ', '-')}`
