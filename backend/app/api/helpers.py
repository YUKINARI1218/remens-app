"""Shared API helpers: current-user lookup and request validation."""
from __future__ import annotations

from flask import request
from flask_jwt_extended import get_jwt_identity

from app.extensions import db
from app.models import User
from app.services.errors import ResourceNotFound, ServiceError


def current_user() -> User:
    """Load the authenticated user from the JWT identity."""
    user_id = int(get_jwt_identity())
    user = db.session.query(User).filter_by(user_id=user_id, deleted_at=None).first()
    if user is None:
        raise ResourceNotFound("user not found")
    return user


def require_field(field: str):
    """Return a required field from the JSON body or raise a 400."""
    data = request.get_json(silent=True) or {}
    value = data.get(field)
    if value is None or (isinstance(value, str) and not value.strip()):
        raise ServiceError(f"'{field}' は必須です")
    return value
