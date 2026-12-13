from pathlib import Path

import pandas as pd

BASE_DIR = Path(__file__).resolve().parents[1]
data_path = BASE_DIR / "data/raw/breast_cancer.csv"
clean_path = BASE_DIR / "data/processed/cleaned_data.csv"

df = pd.read_csv(data_path)

print("Original shape:", df.shape)
print("Missing values before cleaning:", df.isnull().sum().sum())

df = df.drop(columns=["id", "Unnamed: 32"])

df.columns = df.columns.str.replace(" ", "_")

df["diagnosis"] = df["diagnosis"].map({"B": 0, "M": 1})

df = df.dropna()
df = df.drop_duplicates()

features = df.drop(columns=["diagnosis"])

print("\nClean shape:", df.shape)
print("Missing values after cleaning:", df.isnull().sum().sum())
print("Duplicate rows after cleaning:", df.duplicated().sum())
print("Duplicate feature rows:", features.duplicated().sum())

print("\nData types after cleaning:")
print(df.dtypes.value_counts())

print("\nClass distribution:")
print(df["diagnosis"].value_counts())

df.to_csv(clean_path, index=False)
print("\nCleaned dataset saved to:", clean_path)
