from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd

BASE_DIR = Path(__file__).resolve().parents[1]
data_path = BASE_DIR / "data/raw/breast_cancer.csv"
figure_path = BASE_DIR / "results/figures/class_distribution.png"

df = pd.read_csv(data_path)

print("Dataset source: UCI Breast Cancer Wisconsin (Diagnostic)")
print("Dataset shape (rows, columns):", df.shape)

print("\nFirst 5 rows:")
print(df.head())

print("\nColumn names:")
print(df.columns.tolist())

print("\nData types:")
print(df.dtypes)

print("\nMissing values:")
print(df.isnull().sum())

print("\nDuplicate rows:", df.duplicated().sum())

print("\nExcluded columns: id and Unnamed: 32 (empty column)")
print("Features: 30 numeric tumor measurements")
print("Target: diagnosis (B = Benign, M = Malignant)")

print("\nClass distribution:")
print(df["diagnosis"].value_counts())

counts = df["diagnosis"].value_counts()

plt.figure(figsize=(7, 5))
bars = plt.bar(
    ["Benign (B)", "Malignant (M)"],
    [counts["B"], counts["M"]],
    color=["#2A9D8F", "#E76F51"],
)
plt.bar_label(bars)
plt.title("Breast Cancer Class Distribution")
plt.xlabel("Tumor Type")
plt.ylabel("Number of Samples")
plt.tight_layout()
plt.savefig(figure_path, dpi=300)
plt.close()

print("\nClass distribution chart saved successfully!")
