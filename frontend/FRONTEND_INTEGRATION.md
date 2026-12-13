# Frontend integration handoff

For **Ahmad Hannani** (Data Analysis & Machine Learning) and **Baraa** (Backend
& System Integration), from **Abdulqader Ishtayeh** (Frontend Development).

**Status: the contract below is provisional. Ahmad and Baraa must confirm the
final input schema and response semantics before final integration.**

No Flask prediction endpoint or machine learning code was implemented by the
frontend module. A real model prediction is not available until those modules
are connected. The existing health endpoint is independent of prediction.

## Architecture and running

React Router connects Home (`/`), Prediction (`/predict`), and About (`/about`).
`App.jsx` composes the navigation, routes, footer, accessibility behavior, and
optional demo banner. `PredictionForm` owns input strings and validation errors;
`Prediction` owns the asynchronous request and result state. Reusable
components render the fields, groups, progress, errors, and result.

Configuration lives in `src/config/`, validation in `src/utils/validation.js`,
and real API communication in `src/services/predictionApi.js`. Demo fixtures
are isolated under `src/demo/` and are not imported by the real API service.

From the repository root in PowerShell:

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

The local frontend uses port 5173. Existing `vite.config.js` forwards `/api`
requests to the local Flask backend at `http://127.0.0.1:5000` (localhost).

| Environment variable | Default | Rule                                                                   |
| -------------------- | ------- | ---------------------------------------------------------------------- |
| `VITE_API_BASE_URL`  | `/api`  | API root, excluding `/predict`; can be `https://your-host.example/api` |
| `VITE_DEMO_MODE`     | `false` | Only literal `true` enables static demonstrations                      |

Copy `frontend/.env.example` to `frontend/.env.local` for overrides, and restart
Vite after editing it. Never put secrets in `VITE_*` variables: they are public
browser configuration. Do not commit `.env.local`.

## Proposed endpoint

**POST `/api/predict`**

Headers: `Content-Type: application/json`, `Accept: application/json`.
The real service uses the native Fetch API and a 15-second timeout. It sends
named raw numeric features, never an unlabeled array or numeric strings.

### Complete example request

These are the verified 30 numeric values from the first data row of the
supplied CSV. This example has **no expected prediction attached**.

```json
{
  "features": {
    "radius_mean": 17.99,
    "texture_mean": 10.38,
    "perimeter_mean": 122.8,
    "area_mean": 1001,
    "smoothness_mean": 0.1184,
    "compactness_mean": 0.2776,
    "concavity_mean": 0.3001,
    "concave points_mean": 0.1471,
    "symmetry_mean": 0.2419,
    "fractal_dimension_mean": 0.07871,
    "radius_se": 1.095,
    "texture_se": 0.9053,
    "perimeter_se": 8.589,
    "area_se": 153.4,
    "smoothness_se": 0.006399,
    "compactness_se": 0.04904,
    "concavity_se": 0.05373,
    "concave points_se": 0.01587,
    "symmetry_se": 0.03003,
    "fractal_dimension_se": 0.006193,
    "radius_worst": 25.38,
    "texture_worst": 17.33,
    "perimeter_worst": 184.6,
    "area_worst": 2019,
    "smoothness_worst": 0.1622,
    "compactness_worst": 0.6656,
    "concavity_worst": 0.7119,
    "concave points_worst": 0.2654,
    "symmetry_worst": 0.4601,
    "fractal_dimension_worst": 0.1189
  }
}
```

The keys above are also the complete provisional feature list. Preserve the
spaces in all three `concave points_*` names. Never include `id`, `diagnosis`,
or `Unnamed: 32`. The CSV's unnamed trailing header has been preserved in raw
data; it is not an input field.

### Successful response

HTTP 200 with JSON. This is an **illustrative contract example**, not a real
prediction for the request above:

```json
{
  "prediction": "Malignant",
  "probability": 0.94
}
```

`prediction` must be exactly **`Benign`** or **`Malignant`**. Labels are
case-sensitive. No numeric class IDs, lowercase labels, or other labels are
accepted by the frontend.

`probability` is optional. When included, it must be a finite JSON number from
0 through 1 representing **the probability of the returned predicted class**.
For a Benign result, it means P(Benign); for a Malignant result, P(Malignant).
It is not necessarily P(Malignant) for every response. The frontend displays
it as a percentage and does not describe it as medical certainty.

If a valid probability is unavailable, **omit the property**:

```json
{ "prediction": "Benign" }
```

Do not send a percentage such as 94, a string such as `"0.94"`, or null. The
frontend rejects invalid probabilities and never invents a missing value.

### Error response

Return an appropriate failed HTTP status and a useful, non-sensitive message:

```json
{ "error": "Invalid or missing feature values" }
```

Suggested semantics: HTTP 400 for invalid input, HTTP 503 when the model is
unavailable, and HTTP 500 for an unexpected server failure. Do not return a
successful HTTP status containing an error object or expose server tracebacks.

The frontend handles failed statuses, malformed JSON/results, network failure,
missing endpoints, and timeout. HTTP 404/502/503/504 and an empty HTTP 500 proxy
response show a service-unavailable state. Other failed HTTP responses show an
API error. Inputs are retained after failure, controls become available again,
and the user can retry. Editing measurements clears any stale classification.

## For Ahmad: finalize the feature contract

1. Supply the final selected feature list, exact names, and training input order.
2. Confirm whether names remain identical to the CSV or are normalized inside
   the saved pipeline. Agree on any mapping with Baraa before changing inputs.
3. Save the complete fitted preprocessing and Logistic Regression pipeline.
   StandardScaler and any other learned transformations belong in that pipeline,
   fitted on training data only. The frontend does not apply them.
4. Confirm the target mapping: Benign = 0, Malignant = 1, and the class order used
   by the saved classifier. Coordinate probability semantics with Baraa.

### Changing selected features without rewriting JSX

`src/config/features.js` generates the provisional definitions. Every feature
contains an exact `name`, readable `label`, `group`, `description`, `inputType`,
`step`, and `validation` rules. No individual fields are hardcoded in JSX.

`SELECTED_FEATURE_NAMES = null` includes all 30 features. After team agreement,
replace null with an array of selected exact names, for example:

```js
export const SELECTED_FEATURE_NAMES = ['radius_mean', 'texture_mean']
```

The form, required-input count, progress, validation, request, and active groups
adapt automatically. Groups without selected features are omitted. Unknown
names or an empty selection fail fast as a configuration error. If the agreed
schema introduces renamed or new features, update the definitions and verified
sample data together, then update contract tests and documentation.

The browser sends a named object. The backend must still arrange columns in
the model's documented training order; it must not rely on JSON property order.

## For Baraa: connect the pipeline

1. Implement POST `/api/predict` in Flask and load Ahmad's saved complete pipeline
   once for inference. Do not retrain when a request arrives.
2. Validate the JSON shape, required exact keys, numeric types, and finite values
   independently of frontend validation. Do not add patient identifiers.
3. Arrange the named values using the final agreed model input schema and pass
   the raw measurements to the fitted pipeline. Avoid scaling them twice.
4. Map the model's result to exact `Benign` / `Malignant` strings. If returning
   probability, locate the predicted class in the classifier's actual class
   order instead of always selecting the Malignant probability column.
5. Return the agreed JSON success/error shape and status. Keep server internals
   out of client error messages.
6. Run Flask locally on port 5000 and test both direct and proxied requests.
   Configure CORS only as needed for the final deployment origin.

This document describes the work; it does not implement Baraa's endpoint.

## Demo isolation and disabling

Demo mode is off by default. Enabling `VITE_DEMO_MODE=true` shows a persistent
**Demo Mode — No Real Model Prediction** banner and scenario selector. The
fixtures under `src/demo/` return static Benign/Malignant examples or throw
static UI errors. They never analyze the measurements or call the prediction
API. The Malignant fixture includes an explicitly labeled example probability
of 0.82; the Benign fixture omits probability.

Set `VITE_DEMO_MODE=false`, remove any true environment override, restart Vite,
and rebuild before final integration. The real API service contains no fixture
fallback. Demo code can be removed later by deleting `src/demo/` and removing
the guarded demo branches/banner from `Prediction.jsx` and `App.jsx`.

## Remaining integration checklist

- Ahmad and Baraa approve the feature names, input schema, labels, and probability.
- Connect the final saved pipeline and implement server-side validation.
- Test the real model with valid records and invalid/error cases end to end.
- Rebuild with demo mode disabled and verify the final hosting/API configuration.
- Capture a real prediction screenshot only after successful real integration.
- Update the repository-level project status when the team reviews the modules.

Input values are kept only in component memory and cleared on reset or leaving
the page. The frontend makes no claim about future backend storage: Baraa and
the team must document any server-side logging or persistence they introduce.
