from pathlib import Path
import json

import joblib
import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    precision_score,
    recall_score,
)
from sklearn.model_selection import train_test_split

BASE_DIR = Path(__file__).resolve().parents[1]
data_path = BASE_DIR / "data/processed/cleaned_data.csv"
model_path = BASE_DIR / "machine_learning/models/breast_cancer_model.joblib"
metrics_path = BASE_DIR / "results/metrics/evaluation_metrics.json"

df = pd.read_csv(data_path)
model = joblib.load(model_path)

X = df.drop(columns=["diagnosis"])
y = df["diagnosis"]

_, X_test, _, y_test = train_test_split(
    X,
    y,
    test_size=0.3,
    random_state=42,
    stratify=y,
)

y_pred = model.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)
precision = precision_score(y_test, y_pred, pos_label=1)
recall = recall_score(y_test, y_pred, pos_label=1)
cm = confusion_matrix(y_test, y_pred, labels=[0, 1])

print(f"Accuracy: {accuracy:.4f}")
print(f"Precision: {precision:.4f}")
print(f"Recall: {recall:.4f}")

print("\nPositive class: Malignant (1)")
print("\nConfusion Matrix:")
print("Rows = actual, columns = predicted")
print("Order: [Benign (0), Malignant (1)]")
print(cm)

print("\nClassification Report:")
print(classification_report(
    y_test,
    y_pred,
    target_names=["Benign", "Malignant"],
))

metrics = {
    "accuracy": float(accuracy),
    "precision": float(precision),
    "recall": float(recall),
    "confusion_matrix": cm.tolist(),
    "test_samples": len(y_test),
}

with open(metrics_path, "w", encoding="utf-8") as file:
    json.dump(metrics, file, indent=4)

plt.figure(figsize=(7, 5))
sns.heatmap(
    cm,
    annot=True,
    fmt="d",
    cmap="Blues",
    xticklabels=["Benign", "Malignant"],
    yticklabels=["Benign", "Malignant"],
)
plt.title("Logistic Regression - Confusion Matrix")
plt.xlabel("Predicted Diagnosis")
plt.ylabel("Actual Diagnosis")
plt.tight_layout()
plt.savefig(BASE_DIR / "results/figures/confusion_matrix.png", dpi=300)
plt.close()

plt.figure(figsize=(8, 5))
bars = plt.bar(
    ["Accuracy", "Precision", "Recall"],
    [accuracy * 100, precision * 100, recall * 100],
    color=["#2A9D8F", "#457B9D", "#E9C46A"],
)
plt.bar_label(bars, fmt="%.2f%%", padding=3)
plt.ylim(0, 110)
plt.ylabel("Score (%)")
plt.title("Logistic Regression Performance")
plt.tight_layout()
plt.savefig(BASE_DIR / "results/figures/model_performance.png", dpi=300)
plt.close()

print("\nEvaluation results saved successfully!")
