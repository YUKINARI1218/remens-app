"""Reward catalog, exchange, and owned items."""
from __future__ import annotations

from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required

from app.extensions import db
from app.models import UserItem
from app.api.helpers import current_user
from app.services import rewards as reward_service

bp = Blueprint("rewards", __name__, url_prefix="/api")


@bp.get("/rewards")
@jwt_required()
def list_rewards():
    user = current_user()
    return jsonify({"rewards": reward_service.list_rewards(user)})


@bp.post("/rewards/<int:reward_id>/exchange")
@jwt_required()
def exchange_reward(reward_id: int):
    """④ ポイント交換: 残高減算と特典付与を同一トランザクションで実行."""
    user = current_user()
    result = reward_service.exchange(user.user_id, reward_id)
    return jsonify(result), 201


@bp.get("/me/items")
@jwt_required()
def my_items():
    user = current_user()
    items = (
        db.session.query(UserItem)
        .filter_by(user_id=user.user_id)
        .order_by(UserItem.acquired_at.desc())
        .all()
    )
    return jsonify({"items": [i.to_dict() for i in items]})
