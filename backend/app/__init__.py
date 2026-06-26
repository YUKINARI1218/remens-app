"""Application factory for the RE+MENS backend API."""
from __future__ import annotations

from flask import Flask, jsonify

from config import Config
from app.extensions import cors, db, jwt, migrate
from app.services.errors import ServiceError


def create_app(config_object: type = Config) -> Flask:
    app = Flask(__name__)
    app.config.from_object(config_object)

    # Extensions
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    cors.init_app(
        app,
        resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}},
        supports_credentials=True,
    )

    # Models must be imported so SQLAlchemy/migrations see them.
    from app import models  # noqa: F401

    # Blueprints
    from app.api import register_blueprints

    register_blueprints(app)

    # CLI commands (init-db / seed / rank-judge)
    from app.cli import register_cli

    register_cli(app)

    _register_error_handlers(app)

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok"})

    return app


def _register_error_handlers(app: Flask) -> None:
    @app.errorhandler(ServiceError)
    def handle_service_error(err: ServiceError):
        return (
            jsonify({"error": {"code": err.code, "message": err.message}}),
            err.status_code,
        )

    @jwt.unauthorized_loader
    def missing_token(reason: str):
        return jsonify({"error": {"code": "unauthorized", "message": reason}}), 401

    @jwt.invalid_token_loader
    def invalid_token(reason: str):
        return jsonify({"error": {"code": "invalid_token", "message": reason}}), 422

    @jwt.expired_token_loader
    def expired_token(_header, _payload):
        return (
            jsonify({"error": {"code": "token_expired", "message": "token expired"}}),
            401,
        )
