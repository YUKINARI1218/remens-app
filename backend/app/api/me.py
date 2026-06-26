"""Current-user profile, point history, and event countdown (for MobileHome)."""
from __future__ import annotations

from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required

from app import rules
from app.extensions import db
from app.models import PointTransaction, UserEvent
from app.api.helpers import current_user
from app.utils.timezone import today_jst

bp = Blueprint("me", __name__, url_prefix="/api/me")


def _next_rank_info(streak: int) -> dict | None:
    """Next rank target and remaining days, for the home-screen progress bar."""
    if streak < rules.RANK_THRESHOLDS[rules.RANK_SILVER]:
        target, label = rules.RANK_SILVER, rules.RANK_LABELS[rules.RANK_SILVER]
    elif streak < rules.RANK_THRESHOLDS[rules.RANK_GOLD]:
        target, label = rules.RANK_GOLD, rules.RANK_LABELS[rules.RANK_GOLD]
    else:
        return None
    threshold = rules.RANK_THRESHOLDS[target]
    return {
        "next_rank": target,
        "next_rank_label": label,
        "threshold_days": threshold,
        "remaining_days": max(0, threshold - streak),
    }


@bp.get("")
@jwt_required()
def profile():
    user = current_user()

    event = (
        db.session.query(UserEvent)
        .filter_by(user_id=user.user_id, is_active=True)
        .order_by(UserEvent.event_date.asc())
        .first()
    )
    days_until_event = None
    if event is not None:
        days_until_event = max(0, (event.event_date - today_jst()).days)

    data = user.to_dict()
    data["next_rank"] = _next_rank_info(user.current_streak)
    data["event"] = (
        {
            "event_name": event.event_name,
            "event_date": event.event_date.isoformat(),
            "days_until_event": days_until_event,
        }
        if event
        else None
    )
    return jsonify(data)


@bp.get("/transactions")
@jwt_required()
def transactions():
    user = current_user()
    rows = (
        db.session.query(PointTransaction)
        .filter_by(user_id=user.user_id)
        .order_by(PointTransaction.created_at.desc())
        .limit(100)
        .all()
    )
    return jsonify({"transactions": [t.to_dict() for t in rows]})
