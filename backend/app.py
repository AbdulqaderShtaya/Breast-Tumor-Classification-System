
"""Flask backend for breast tumor classification."""

from flask import Flask, jsonify, request
from flask_cors import CORS

from backend.services.prediction_service import predict_tumor

app = Flask(__name__)

CORS(
    app,
    resources={
        r"/api/*": {
            "origins": ["http://localhost:5173", "http://127.0.0.1:5173"]
        }
    },
)


@app.get("/api/health")
def health():
    """Confirm that the backend is running."""
    return jsonify(status="ok", message="Backend is running.")


@app.post("/api/predict")
def predict():
    """Receive tumor features and return a prediction."""

    data = request.get_json(silent=True)

    if not isinstance(data, dict) or not isinstance(data.get("features"), dict):
        return jsonify(error="Invalid or missing feature values"), 400

    try:
        result = predict_tumor(data["features"])
        return jsonify(result), 200

    except ValueError:
        return jsonify(error="Invalid or missing feature values"), 400

    except Exception:
        app.logger.exception("Prediction failed.")
        return jsonify(error="Prediction service unavailable"), 500


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
