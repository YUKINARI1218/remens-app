"""Point award logic (① 商品QRスキャン / ② メイク動画視聴 / ③ 習慣化ログ).

Common rules implemented here:
- 1日1回まで: evaluated against the JST calendar day (00:00 JST reset).
- ランク倍率: base points * multiplier, floored (一律切り捨て).
- 排他制御: the user row is locked (SELECT ... FOR UPDATE) while points change,
  so a concurrent rank-judge batch or another request cannot corrupt the balance.
"""
from __future__ import annotations

from datetime import datetime, timezone

from app import rules
from app.extensions import db
from app.models import (
    HabitLog,
    LearningContent,
    PointTransaction,
    Product,
    User,
    VideoViewLog,
)
from app.services.errors import DailyLimitReached, ResourceNotFound
from app.utils.timezone import jst_day_bounds, today_jst


def _lock_user(user_id: int) -> User:
    """Fetch the user with a row lock (no-op on SQLite, real lock on MySQL)."""
    user = db.session.query(User).filter_by(user_id=user_id).with_for_update().first()
    if user is None or user.deleted_at is not None:
        raise ResourceNotFound("user not found")
    return user


def _awarded_today(user_id: int, tx_type: str) -> bool:
    """True if a point transaction of this type already exists today (JST)."""
    start, end = jst_day_bounds()
    exists = (
        db.session.query(PointTransaction.transaction_id)
        .filter(
            PointTransaction.user_id == user_id,
            PointTransaction.transaction_type == tx_type,
            PointTransaction.created_at >= start,
            PointTransaction.created_at < end,
        )
        .first()
    )
    return exists is not None


def _credit(user: User, base_points: int, tx_type: str) -> int:
    """Apply rank multiplier, write the ledger row, update the balance."""
    awarded = rules.apply_rank_multiplier(base_points, user.user_rank)
    db.session.add(
        PointTransaction(
            user_id=user.user_id, amount=awarded, transaction_type=tx_type
        )
    )
    user.total_points += awarded
    return awarded


def _result(user: User, awarded: int, **extra) -> dict:
    payload = {
        "awarded_points": awarded,
        "total_points": user.total_points,
        "rank": user.user_rank,
        "rank_multiplier": rules.RANK_MULTIPLIERS.get(user.user_rank, 1.0),
    }
    payload.update(extra)
    return payload


# --------------------------------------------------------------------------
# ① 商品QRコードスキャン: 50pt / 1日1回
# --------------------------------------------------------------------------
def scan_product(user_id: int, qr_code_hash: str) -> dict:
    product = (
        db.session.query(Product)
        .filter_by(qr_code_hash=qr_code_hash, deleted_at=None)
        .first()
    )
    if product is None:
        raise ResourceNotFound("invalid QR code")

    user = _lock_user(user_id)
    if _awarded_today(user_id, rules.TX_SCAN):
        raise DailyLimitReached("本日のスキャンポイントは既に付与済みです")

    awarded = _credit(user, rules.SCAN_POINTS, rules.TX_SCAN)

    # Record the scan as a habit log entry (購入証明) and surface the unlocked video.
    db.session.add(
        HabitLog(
            user_id=user_id,
            product_id=product.product_id,
            scan_date=today_jst(),
            is_achieved=True,
        )
    )
    unlocked = (
        db.session.query(LearningContent)
        .filter_by(product_id=product.product_id, deleted_at=None)
        .first()
    )
    db.session.commit()

    return _result(
        user,
        awarded,
        product={"product_id": product.product_id, "product_name": product.product_name},
        unlocked_content=unlocked.to_dict() if unlocked else None,
    )


# --------------------------------------------------------------------------
# ② メイク動画視聴: 10pt / 1日1回 (再生ページを開いた時点で付与)
# --------------------------------------------------------------------------
def watch_video(user_id: int, content_id: int) -> dict:
    content = (
        db.session.query(LearningContent)
        .filter_by(content_id=content_id, deleted_at=None)
        .first()
    )
    if content is None:
        raise ResourceNotFound("video not found")

    user = _lock_user(user_id)

    # Always log the view; only the first view of the day awards points.
    db.session.add(VideoViewLog(user_id=user_id, content_id=content_id))

    if _awarded_today(user_id, rules.TX_VIDEO):
        db.session.commit()
        raise DailyLimitReached("本日の動画視聴ポイントは既に付与済みです")

    awarded = _credit(user, rules.VIDEO_POINTS, rules.TX_VIDEO)
    db.session.commit()
    return _result(user, awarded, content_id=content_id)


# --------------------------------------------------------------------------
# ③ スキンケア習慣化ログ: 20pt / 1日1回
# --------------------------------------------------------------------------
def log_habit(user_id: int, product_id: int | None = None) -> dict:
    user = _lock_user(user_id)
    if _awarded_today(user_id, rules.TX_HABIT):
        raise DailyLimitReached("本日の習慣化ログポイントは既に付与済みです")

    db.session.add(
        HabitLog(
            user_id=user_id,
            product_id=product_id,
            scan_date=today_jst(),
            is_achieved=True,
        )
    )
    awarded = _credit(user, rules.HABIT_LOG_POINTS, rules.TX_HABIT)
    # 継続達成日数を加算 (ランク判定の基礎値)
    user.current_streak += 1
    db.session.commit()
    return _result(user, awarded, current_streak=user.current_streak)
