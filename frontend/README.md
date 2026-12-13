# Breast Tumor Classification System - Frontend

Abdulqader Ishtayeh's frontend module for An-Najah National University's
Fundamentals of Artificial Intelligence project.

The React interface is implemented. It includes Home, Prediction, and About
pages, a configurable measurement form, input validation, and a real Fetch API
client. **Real classification requires Ahmad's fitted pipeline and Baraa's
prediction endpoint.** No backend or ML implementation is included here.

## Run on Windows

Requirements: Node.js 22.12+ and npm; verified with Node.js 22.14.0.
From the repository root:

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

Open the Local URL printed by Vite, normally `http://localhost:5173`.
Use `npm.cmd` if PowerShell blocks `npm.ps1`. Only one Vite development process
for this checkout should be running when switching configurations.

## Configuration

Defaults work without a local environment file. For local overrides:

```powershell
Copy-Item .env.example .env.local
```

| Variable            | Default | Meaning                                                |
| ------------------- | ------- | ------------------------------------------------------ |
| `VITE_API_BASE_URL` | `/api`  | API root; the service appends `/predict`               |
| `VITE_DEMO_MODE`    | `false` | Only the exact value `true` enables static UI previews |

Restart Vite after changing environment variables. `VITE_*` values are public
browser configuration, not a place for secrets. `.env.local` is ignored by Git.

The development server proxies `/api` to `http://127.0.0.1:5000`, the local Flask
backend. The API root may instead be an absolute URL ending in `/api` when the
backend is hosted separately. Baraa must then configure the appropriate CORS
origin. Production hosting also needs SPA fallback to `index.html` for React
Router paths and a working API route or configured absolute API root.

## Pages and behavior

- `/`: project overview, a measurement illustration, the three-step workflow,
  dataset facts, classification terminology, and an educational disclaimer.
- `/predict`: dynamic numeric form, three measurement groups, completion
  progress, sample data, reset, validation, request loading, result display,
  retry, and new prediction.
- `/about`: project objective, basic Logistic Regression explanation, dataset,
  stack, limitations, sources, and the three named team members.
- Unknown paths show a friendly page with a Home link.

The default schema uses all 30 numeric features with exact CSV names, including
spaces. `id`, `diagnosis`, and the empty CSV column are excluded. Negative and
decimal finite numbers are supported without undocumented medical limits.
The frontend parses numeric values; it does not scale, normalize, encode, train,
load a model, or perform inference.

The sample contains only the 30 numeric values from the first data row of the
supplied CSV. It includes no identifier, diagnosis, or expected result. Input
values are kept in component memory, not browser storage, and are transmitted
only when the form is submitted.

## Clearly labeled demonstration mode

Set `VITE_DEMO_MODE=true` in `.env.local`, restart Vite, and open `/predict`.
A persistent **Demo Mode — No Real Model Prediction** banner appears. A demo
scenario selector previews Benign, Malignant, service-unavailable, and API-error
states. These are static fixtures, independent of the measurements. The fixed
900 ms delay only makes the loading component visible.

The Malignant fixture's 82% is explicitly an example probability, not a measured
model result. The Benign fixture omits probability. Demo mode sends **no**
prediction request and lives separately under `src/demo/`.

To disable it, set `VITE_DEMO_MODE=false` or remove that override, then restart
Vite and rebuild. Normal mode never substitutes a fixture for an unavailable
backend. Confirm normal mode before capturing a final real prediction.

## Checks

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run build
```

Tests use Node's built-in test runner; no extra testing framework is installed.
They cover schema names, required/decimal/non-finite input, named numeric
payloads, response labels, optional probability, HTTP/network errors, timeout,
and cancellation. Browser and responsive verification results are recorded in
[docs/verification.md](docs/verification.md).

## Structure

```text
frontend/
|-- .env.example
|-- .oxlintrc.json
|-- FRONTEND_INTEGRATION.md
|-- README.md
|-- index.html
|-- package.json
|-- package-lock.json
|-- vite.config.js
|-- public/favicon.svg
|-- src/
|   |-- App.jsx
|   |-- main.jsx
|   |-- assets/.gitkeep
|   |-- components/
|   |   |-- Brand.jsx
|   |   |-- Button.jsx
|   |   |-- Card.jsx
|   |   |-- ErrorMessage.jsx
|   |   |-- FeatureGroup.jsx
|   |   |-- FeatureInput.jsx
|   |   |-- Footer.jsx
|   |   |-- HeroSection.jsx
|   |   |-- LoadingSpinner.jsx
|   |   |-- MedicalDisclaimer.jsx
|   |   |-- Navbar.jsx
|   |   |-- PredictionForm.jsx
|   |   |-- PredictionResult.jsx
|   |   `-- StepIndicator.jsx
|   |-- config/
|   |   |-- environment.js
|   |   |-- features.js
|   |   `-- sampleData.js
|   |-- demo/
|   |   |-- DemoControls.jsx
|   |   `-- predictionFixtures.js
|   |-- pages/{Home,Prediction,About}.jsx
|   |-- services/predictionApi.js
|   |-- utils/validation.js
|   `-- styles/{global,components,pages}.css
|-- tests/
|   |-- predictionApi.test.js
|   `-- validation.test.js
`-- docs/
    |-- frontend-presentation.md
    |-- verification.md
    `-- screenshots/
```

Dependencies: React, React DOM, React Router DOM, and Lucide React. Vite and
Oxlint remain the development tools. Styling uses plain CSS and system fonts;
there are no external font, image, analytics, or patient-data services.

For the exact provisional API contract and team handoff, read
[FRONTEND_INTEGRATION.md](FRONTEND_INTEGRATION.md).

This is an educational project. A classification cannot confirm or rule out
cancer and must not be used for medical decisions.
