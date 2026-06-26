"""Read-only catalog endpoints used by the mobile UI (videos / products)."""
from __future__ import annotations

from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required

from app.extensions import db
from app.models import LearningContent, Product

bp = Blueprint("catalog", __name__, url_prefix="/api")


@bp.get("/videos")
@jwt_required()
def list_videos():
    contents = (
        db.session.query(LearningContent).filter_by(deleted_at=None).all()
    )
    return jsonify({"videos": [c.to_dict() for c in contents]})


@bp.get("/videos/<int:content_id>")
@jwt_required()
def get_video(content_id: int):
    content = (
        db.session.query(LearningContent)
        .filter_by(content_id=content_id, deleted_at=None)
        .first()
    )
    if content is None:
        return jsonify({"error": {"code": "not_found", "message": "video not found"}}), 404
    return jsonify(content.to_dict())


@bp.get("/products")
@jwt_required()
def list_products():
    products = db.session.query(Product).filter_by(deleted_at=None).all()
    return jsonify({"products": [p.to_dict() for p in products]})
