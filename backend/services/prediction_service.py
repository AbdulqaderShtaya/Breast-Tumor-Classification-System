
import json
from pathlib import Path
import pandas as pd
import numpy as np

from backend.services.model_service import get_model


BASE_DIR = Path(__file__).resolve().parents[2]
CONTRACT_PATH = (
    BASE_DIR / "machine_learning" / "models" / "model_contract.json"
)

with CONTRACT_PATH.open("r", encoding="utf-8") as file:
    CONTRACT = json.load(file)

FEATURE_NAMES = CONTRACT["features"]
CLASSES = CONTRACT["classes"]

model = get_model()


def predict_tumor(features):
    """Validate measurements and return the model prediction."""

    if not isinstance(features, dict):
        raise ValueError("Features must be a JSON object.")

    normalized_features = {
        name.replace("concave points_", "concave_points_"): name
        for name in features
    }

    expected_names = set(FEATURE_NAMES)
    received_names = set(normalized_features)

    if received_names != expected_names:
        raise ValueError("Invalid or missing feature values.")

    values = []

    for feature_name in FEATURE_NAMES:
        original_name = normalized_features[feature_name]
        value = features[original_name]

        if isinstance(value, bool) or not isinstance(value, (int, float)):
            raise ValueError("All feature values must be numbers.")

        if not np.isfinite(value):
            raise ValueError("All feature values must be finite.")

        values.append(float(value))

    input_data = pd.DataFrame([values], columns=FEATURE_NAMES)

    predicted_class = model.predict(input_data)[0]
    prediction = CLASSES[str(int(predicted_class))]

    probability = None

    if hasattr(model, "predict_proba"):
        probabilities = model.predict_proba(input_data)[0]
        class_index = list(model.classes_).index(predicted_class)
        probability = float(probabilities[class_index])

    result = {"prediction": prediction}

    if probability is not None and np.isfinite(probability):
        result["probability"] = probability

    return result
