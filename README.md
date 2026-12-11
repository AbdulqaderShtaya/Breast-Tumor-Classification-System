# Breast Tumor Classification System

An-Najah National University | Fundamentals of Artificial Intelligence

## Problem and objective

This educational project will classify breast tumors as **Benign** or
**Malignant** from numeric tumor measurements using **Logistic Regression**.
The objective is to demonstrate a complete, understandable machine learning
workflow and eventually connect a saved pipeline to a simple web application.

## Current status

**Initial setup only.** The repository contains a working React placeholder,
a Flask health endpoint, the original provisional dataset, documentation, and
TODO files for the team.

Data preprocessing, model training, evaluation, the final frontend, prediction
API, and model integration **are not implemented**. There are no trained models,
predictions, evaluation metrics, charts, or presentation slides yet.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript/JSX, CSS; native Fetch API planned |
| Backend | Python, Flask, Flask-CORS, REST API |
| Machine learning | Pandas, NumPy, Scikit-learn, Logistic Regression, Joblib |
| Visualization | Matplotlib, Seaborn |
| Development | Git, GitHub, VS Code, Python virtual environment, npm, pytest |

The frontend uses JavaScript, with no TypeScript, database, or authentication.

## Dataset overview

The user-supplied `Breast Cancer Dataset.csv` is preserved byte-for-byte at
`data/raw/breast_cancer.csv`. It is provisional and may be replaced by the team.

- 569 records and 33 columns when loaded with Pandas.
- 30 numeric tumor features, `id`, `diagnosis`, and one completely empty column
  that Pandas names `Unnamed: 32`.
- 357 Benign (`B`) and 212 Malignant (`M`) records.
- No fully duplicated rows or duplicated 30-feature records.
- 569 missing values in the empty column; none in the numeric features.
- No preprocessing has been performed.

All 569 record IDs and diagnoses and all 17,070 numeric feature values match the
public [UCI Breast Cancer Wisconsin (Diagnostic) dataset](https://archive.ics.uci.edu/dataset/17/breast+cancer+wisconsin+diagnostic).
UCI publishes it under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
Attribution, the exact-file hash, the CSV header quirk, and the publication
review are recorded in [data/README.md](data/README.md).

## Project structure

```text
Breast-Tumor-Classification-System/
|-- .env.example
|-- .gitattributes
|-- .gitignore
|-- README.md
|-- requirements.txt
|-- backend/
|   |-- app.py
|   |-- routes/
|   `-- services/
|-- data/
|   |-- README.md
|   |-- raw/breast_cancer.csv
|   `-- processed/
|-- frontend/
|   |-- .oxlintrc.json
|   |-- index.html
|   |-- package.json
|   |-- package-lock.json
|   |-- vite.config.js
|   |-- public/
|   `-- src/
|       |-- App.jsx
|       |-- main.jsx
|       |-- assets/
|       |-- components/
|       |-- pages/
|       |-- services/
|       `-- styles/global.css
|-- machine_learning/
|   |-- data_exploration.py
|   |-- preprocessing.py
|   |-- train.py
|   |-- evaluate.py
|   |-- notebooks/
|   `-- models/
|-- results/
|   |-- figures/
|   `-- metrics/
|-- tests/
|-- docs/
|   `-- machine-learning-requirements.md
`-- presentation/
```

Empty directories contain `.gitkeep`. Local `.venv/`, `node_modules/`, and
`dist/` are intentionally excluded from Git.

## Windows installation

Install Git, Python 3.14, and Node.js 22.12+ with npm. The initial setup was
verified with Python 3.14.5, Node.js 22.14.0, and npm 10.9.2. VS Code is optional.

Open PowerShell in the directory where you want to clone the project:

```powershell
git clone https://github.com/AbdulqaderShtaya/Breast-Tumor-Classification-System.git
cd Breast-Tumor-Classification-System
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
cd frontend
npm.cmd ci
cd ..
```

The commands call the virtual environment's Python directly, so PowerShell
activation and execution-policy changes are unnecessary. `npm.cmd` also works
when PowerShell blocks `npm.ps1`. The `.env` copy is optional; defaults already
use the local backend at port 5000. Never commit `.env`.

## Start the backend

From the repository root in the first terminal:

```powershell
.\.venv\Scripts\python.exe -m flask --app backend/app.py run --host 127.0.0.1 --port 5000
```

The Flask development server listens at `http://127.0.0.1:5000`.
`python backend/app.py` also works when the virtual environment is active.

## Start the frontend

From the repository root in a second terminal:

```powershell
cd frontend
npm.cmd run dev
```

Open `http://localhost:5173`. Vite forwards `/api` requests to
`http://127.0.0.1:5000` during development. The port is fixed at 5173 so it stays
consistent with Flask's allowed local CORS origins. Future frontend services
should use the browser's native `fetch('/api/...')`.

The page currently shows only the project title and an under-development
message. It makes no prediction requests.

## Health check

```powershell
Invoke-RestMethod http://127.0.0.1:5000/api/health
Invoke-RestMethod http://localhost:5173/api/health
```

Both return HTTP 200 with:

```json
{"message": "Backend is running.", "status": "ok"}
```

The second URL also checks the Vite development proxy. This is the only
application API endpoint; `/api/predict` is not implemented.

## Build and development checks

```powershell
cd frontend
npm.cmd run build
npm.cmd run lint
cd ..
.\.venv\Scripts\python.exe -m pip check
```

`npm.cmd run preview` previews the frontend build only. The `/api` proxy is a
development-server setting; production hosting and API routing are future work.
`tests/` is reserved for meaningful tests added with the future modules; no test
suite is implemented in this setup.

## Machine learning requirements

- Use Logistic Regression only, with Benign = 0 and Malignant = 1.
- Explore dataset size, features, target, and class distribution.
- Use 70% training / 30% testing with `random_state=42` and `stratify=y`.
- Preserve raw data. Remove the empty column and exclude `id` from model inputs
  during future preprocessing.
- Prevent leakage: split before fitting transformations, and fit missing-value
  handling and `StandardScaler` on training data only.
- Evaluate the final pipeline once on the held-out test set using Accuracy,
  Precision, Recall, and the Confusion Matrix; Malignant (1) is positive.
- Save the complete fitted preprocessing and Logistic Regression pipeline with
  Joblib, including a documented input schema. Flask must load it without
  retraining.

See [docs/machine-learning-requirements.md](docs/machine-learning-requirements.md)
and the TODO files. These are future requirements, not completed functionality.

## Team collaboration

Each team member should update local `main` before creating their own branch:

```powershell
git switch main
git pull --ff-only origin main
git switch -c feature/your-module
```

Suggested future branches, to be created by teammates when they begin:

- `feature/data-preprocessing`
- `feature/ml-model`
- `feature/backend-api`
- `feature/frontend`
- `feature/documentation`

These branches are not created or assigned during initialization. Make focused
commits, push your branch, and open a pull request to `main`. Review each other's
changes before merging. Coordinate feature names and order across preprocessing,
the saved pipeline, API validation, and the frontend form. Never force push,
edit the raw CSV in place, or commit secrets or local dependencies.

## Remaining work

| Module | Future work |
| --- | --- |
| Data exploration/preprocessing | Inspect, document, visualize, and prepare data while preserving raw input |
| ML model | Implement the split, training pipeline, one final evaluation, and Joblib export |
| Backend API | Load the saved pipeline, validate inputs, and implement predictions without retraining |
| Frontend | Build the final form, input validation, Fetch communication, and clear result display |
| Tests/integration | Add meaningful module and integration tests and verify the complete workflow |
| Documentation/presentation | Record real methods/results, prepare slides and screenshots, and rehearse the live demonstration |

## Educational use only

This is an academic demonstration, not a clinical diagnostic tool. It must not
be used to diagnose, treat, or make medical decisions. Consult a qualified
healthcare professional for medical concerns.
