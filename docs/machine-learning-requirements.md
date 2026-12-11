# Future machine learning implementation

These requirements document the team's later work. All Python files under
`machine_learning/` currently contain only docstrings and TODO comments.

## Exploration

Describe dataset size, features, target, data types, and class distribution.
Create a real class-distribution chart and inspect missing values, complete
duplicate rows, and duplicate feature records separately. Report findings
honestly; never introduce errors or fabricated data for demonstration.

## Preprocessing and leakage prevention

Preserve `data/raw/breast_cancer.csv`. During future implementation, remove the
empty `Unnamed: 32` column, exclude `id` from inputs, normalize inconsistent
column names, and encode `diagnosis` as `B = 0`, `M = 1`. Determine whether any
numeric missing-value handling is needed. Document before-and-after results;
write any cleaned data only under `data/processed/`.

Split with `test_size=0.30`, `random_state=42`, and `stratify=y`. This gives
70% training and 30% testing. Do not fit transformations on the full dataset.
Fit `StandardScaler`, and any required imputer, on training data only as part
of the model pipeline. Apply the fitted transformations to the held-out test
partition without refitting. If tuning is needed, keep it within training
data; the final test set must remain untouched until final evaluation.

## Training, evaluation, and export

Use **Logistic Regression only**. Create a Scikit-learn pipeline containing
the fitted preprocessing and classifier. Define and retain the exact input
feature names and order used by the pipeline.

Evaluate the final pipeline **once** on the held-out test set. Calculate
Accuracy, Precision, Recall, and the Confusion Matrix. Treat **Malignant (1)**
as the positive class and Benign as 0; document confusion-matrix label order
and axes. Save only actual metrics and figures in `results/metrics/` and
`results/figures/`.

Save the complete fitted pipeline with **Joblib** under
`machine_learning/models/`. Record the expected input schema and dependency
versions. Flask must load this artifact for inference without retraining.
Required future model artifacts are not excluded by `.gitignore`.

## Later integration and academic deliverables

The backend team will implement input validation and a prediction API after
the model contract exists. The frontend team will create the final form and
use the native Fetch API. Coordinate column names, feature order, B/M mapping,
and validation rules before integration. Add meaningful tests with those modules.

The final academic deliverables will include real evaluation results, the
saved model, a working website, and presentation slides showing the problem,
objective, solution, results, code, and website screenshots. Prepare a live
demonstration within the assignment's 10-minute team presentation limit.
No model, figures, metrics, screenshots, or slides are generated during setup.
