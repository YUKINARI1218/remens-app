"""Authentication: login + (demo) registration, issuing JWT access tokens."""
from __future__ import annotations

from datetime import datetime, timezone

from flask import Blueprint, jsonify
from flask_jwt_extended import create_access_token

from app.extensions import db
from app.models import AdminUser, User
from app.api.helpers import require_field
from app.services.errors import ServiceError

bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@bp.post("/login")
def login():
    """Login as an app user (users table)."""
    username = require_field("username")
    password = require_field("password")

    user = db.session.query(User).filter_by(username=username, deleted_at=None).first()
    if user is None or not user.check_password(password):
        raise ServiceError("ユーザー名またはパスワードが正しくありません")

    token = create_access_token(
        identity=str(user.user_id), additional_claims={"user_type": "user"}
    )
    return jsonify({"access_token": token, "user_type": "user", "user": user.to_dict()})


@bp.post("/admin/login")
def admin_login():
    """Login as an administrator (admin_users table)."""
    login_id = require_field("login_id")
    password = require_field("password")

    from werkzeug.security import check_password_hash

    admin = (
        db.session.query(AdminUser).filter_by(login_id=login_id, deleted_at=None).first()
    )
    if admin is None or not check_password_hash(admin.password_hash, password):
        raise ServiceError("ログインIDまたはパスワードが正しくありません")

    admin.last_login_at = datetime.now(timezone.utc)
    db.session.commit()

    token = create_access_token(
        identity=str(admin.admin_id),
        additional_claims={"user_type": "admin", "role": admin.role},
    )
    return jsonify({"access_token": token, "user_type": "admin"})


@bp.post("/register")
def register():
    """Demo self-registration so the flow is testable without an admin tool."""
    username = require_field("username")
    password = require_field("password")

    if db.session.query(User).filter_by(username=username).first():
        raise ServiceError("このユーザー名は既に使用されています")

    user = User(username=username)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    token = create_access_token(
        identity=str(user.user_id), additional_claims={"user_type": "user"}
    )
    return jsonify({"access_token": token, "user_type": "user", "user": user.to_dict()}), 201
