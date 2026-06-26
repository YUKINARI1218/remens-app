"""Point-earning actions: QR scan, video view, habit log."""
from __future__ import annotations

from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required

from app.api.helpers import current_user, require_field
from app.services import points

bp = Blueprint("actions", __name__, url_prefix="/api")


@bp.post("/scan")
@jwt_required()
def scan():
    """① 商品QRコードスキャン: 50pt (1日1回)."""
    user = current_user()
    qr_code_hash = require_field("qr_code_hash")
    result = points.scan_product(user.user_id, qr_code_hash)
    return jsonify(result), 201


@bp.post("/videos/<int:content_id>/view")
@jwt_required()
def view_video(content_id: int):
    """② メイク動画視聴: 10pt (1日1回, 再生開始で付与)."""
    user = current_user()
    result = points.watch_video(user.user_id, content_id)
    return jsonify(result), 201


@bp.post("/habit-logs")
@jwt_required()
def create_habit_log():
    """③ スキンケア習慣化ログ: 20pt (1日1回)."""
    user = current_user()
    from flask import request

    body = request.get_json(silent=True) or {}
    product_id = body.get("product_id")
    result = points.log_habit(user.user_id, product_id)
    return jsonify(result), 201
