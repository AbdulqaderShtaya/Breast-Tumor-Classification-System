from pathlib import Path
import json

import joblib
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

BASE_DIR = Path(__file__).resolve().parents[1]
data_path = BASE_DIR / "data/processed/cleaned_data.csv"
model_path = BASE_DIR / "machine_learning/models/breast_cancer_model.joblib"
contract_path = BASE_DIR / "machine_learning/models/model_contract.json"

df = pd.read_csv(data_path)

X = df.drop(columns=["diagnosis"])
y = df["diagnosis"]

X_train, X_test, y_train, _ = train_test_split(
    X,
    y,
    test_size=0.3,
    random_state=42,
    stratify=y,
)

model = Pipeline([
    ("scaler", StandardScaler()),
    ("classifier", LogisticRegression(max_iter=1000)),
])

model.fit(X_train, y_train)

joblib.dump(model, model_path)

contract = {
    "features": X.columns.tolist(),
    "feature_count": len(X.columns),
    "input_type": "number",
    "classes": {
        "0": "Benign",
        "1": "Malignant",
    },
}

with open(contract_path, "w", encoding="utf-8") as file:
    json.dump(contract, file, indent=4)

print("Training samples:", len(X_train))
print("Testing samples:", len(X_test))
print("Model trained and saved successfully!")
print("Model contract saved successfully!")
