"""
Flask application entry point.
Initializes Flask app, configures session, CORS, and registers blueprints.
"""

from flask import Flask, jsonify
from flask_session import Session
from flask_cors import CORS
from pymongo import MongoClient
from config import Config
from routes import auth_bp

# Initialize Flask app
app = Flask(__name__)
app.config.from_object(Config)

# Initialize MongoDB client for session storage
mongo_client = MongoClient(Config.MONGODB_URI)
app.config["SESSION_MONGODB"] = mongo_client
app.config["SESSION_MONGODB_DB"] = "Authentication"
app.config["SESSION_MONGODB_COLLECT"] = "Sessions"

# Initialize Flask-Session
Session(app)

# Initialize CORS
CORS(app, supports_credentials=True, origins=Config.ALLOWED_ORIGINS)

# Register blueprints
app.register_blueprint(auth_bp)


@app.route('/')
def home():
    """Health check endpoint."""
    return jsonify({"message": "VoyAIage Server is Running"}), 200


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=Config.PORT,
        debug=Config.DEBUG
    )
