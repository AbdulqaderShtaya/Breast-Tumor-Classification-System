
from pathlib import Path
import joblib

# Project root directory
BASE_DIR = Path(__file__).resolve().parents[2]

# Saved model path
MODEL_PATH = BASE_DIR / "machine_learning" / "models" / "breast_cancer_model.joblib"

# Load model once
model = joblib.load(MODEL_PATH)


def get_model():
    return model
