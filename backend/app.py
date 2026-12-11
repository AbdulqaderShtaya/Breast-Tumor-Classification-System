"""Minimal Flask backend for the initial project setup."""

from flask import Flask, jsonify
from flask_cors import CORS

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
    """Confirm that the backend is running without loading a model."""
    return jsonify(status="ok", message="Backend is running.")


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
