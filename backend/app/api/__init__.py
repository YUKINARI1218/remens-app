"""API blueprint registration."""
from app.api.auth import bp as auth_bp
from app.api.me import bp as me_bp
from app.api.actions import bp as actions_bp
from app.api.rewards import bp as rewards_bp
from app.api.catalog import bp as catalog_bp


def register_blueprints(app):
    app.register_blueprint(auth_bp)
    app.register_blueprint(me_bp)
    app.register_blueprint(actions_bp)
    app.register_blueprint(rewards_bp)
    app.register_blueprint(catalog_bp)
