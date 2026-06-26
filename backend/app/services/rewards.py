"""Reward exchange logic (④ ポイント交換 / 3. 特典交換ルール).

Operational rules implemented:
- 残高確認 → ポイント減算 → 特典付与 を同一トランザクションで実行。失敗時ロールバック。
- 排他制御: ユーザー行をロックしてから残高を操作する。
- 重複制限: 取得済みのデジタルコンテンツは再交換不可。
- 提供プロセス: item_type ごとに返却ペイロード (DLURL/シリアル/クーポン/外部フォーム) を変える。
- 体験型は応募登録 (掛け捨て): 落選してもポイントは返還しない。
"""
from __future__ import annotations

from datetime import datetime, timezone

from app import rules
from app.extensions import db
from app.models import PointTransaction, Reward, User, UserItem
from app.services.errors import (
    AlreadyOwned,
    InsufficientPoints,
    RankNotMet,
    ResourceNotFound,
)

# Rank ordering for the optional required_rank gate.
_RANK_ORDER = {rules.RANK_BRONZE: 0, rules.RANK_SILVER: 1, rules.RANK_GOLD: 2}

# Human-readable status messages by item_type, shown on the success screen.
_DELIVERY_MESSAGE = {
    rules.ITEM_DIGITAL: "アプリ内で即時アンロックされました。",
    rules.ITEM_EXPERIENCE: "応募を受け付けました。当選通知は登録メールアドレスへ個別にご連絡します（落選時のポイント返還はありません）。",
    rules.ITEM_REAL_GOODS: "配送先の入力フォームへお進みください。",
    rules.ITEM_COUPON: "下記のクーポンコードを公式通販サイトでご利用ください。",
}


def list_rewards(user: User | None = None) -> list[dict]:
    """Active rewards, annotated with affordability for the current user."""
    rewards = (
        db.session.query(Reward)
        .filter_by(deleted_at=None)
        .order_by(Reward.required_points.asc())
        .all()
    )
    owned_ids = set()
    if user is not None:
        owned_ids = {
            ui.reward_id
            for ui in db.session.query(UserItem.reward_id).filter_by(
                user_id=user.user_id
            )
        }
    result = []
    for r in rewards:
        data = r.to_dict()
        if user is not None:
            data["affordable"] = user.total_points >= r.required_points
            data["already_owned"] = r.reward_id in owned_ids
        result.append(data)
    return result


def _rank_ok(user_rank: str, required_rank: str | None) -> bool:
    if not required_rank:
        return True
    return _RANK_ORDER.get(user_rank, 0) >= _RANK_ORDER.get(required_rank, 0)


def _delivery_payload(reward: Reward) -> dict:
    """Build the item-type-specific payload returned after a successful exchange."""
    payload = {
        "item_type": reward.item_type,
        "message": _DELIVERY_MESSAGE.get(reward.item_type, ""),
    }
    if reward.item_type == rules.ITEM_DIGITAL:
        payload["download_url"] = reward.delivery_payload
    elif reward.item_type == rules.ITEM_COUPON:
        payload["coupon_code"] = reward.delivery_payload
    elif reward.item_type == rules.ITEM_REAL_GOODS:
        payload["form_url"] = reward.delivery_payload
    elif reward.item_type == rules.ITEM_EXPERIENCE:
        payload["forfeit_on_loss"] = True  # 掛け捨て
    return payload


def exchange(user_id: int, reward_id: int) -> dict:
    """Exchange points for a reward inside a single transaction."""
    reward = (
        db.session.query(Reward).filter_by(reward_id=reward_id, deleted_at=None).first()
    )
    if reward is None:
        raise ResourceNotFound("reward not found")

    # Lock the user row for the whole balance mutation (排他制御).
    user = db.session.query(User).filter_by(user_id=user_id).with_for_update().first()
    if user is None or user.deleted_at is not None:
        raise ResourceNotFound("user not found")

    if not _rank_ok(user.user_rank, reward.required_rank):
        raise RankNotMet("このアイテムの交換に必要なランクに達していません")

    # 重複制限: digital items can only be owned once.
    if reward.item_type == rules.ITEM_DIGITAL:
        already = (
            db.session.query(UserItem.user_item_id)
            .filter_by(user_id=user_id, reward_id=reward_id)
            .first()
        )
        if already is not None:
            raise AlreadyOwned("このデジタルコンテンツは既に取得済みです")

    if user.total_points < reward.required_points:
        raise InsufficientPoints("ポイントが足りません")

    try:
        # 1) ポイント減算 + 台帳記録
        user.total_points -= reward.required_points
        db.session.add(
            PointTransaction(
                user_id=user_id,
                amount=-reward.required_points,
                transaction_type=rules.TX_EXCHANGE,
            )
        )
        # 2) 特典付与
        item = UserItem(
            user_id=user_id,
            reward_id=reward_id,
            quantity=1,
            exchange_status="unlocked",
        )
        db.session.add(item)
        db.session.commit()
    except Exception:
        db.session.rollback()
        raise

    return {
        "user_item_id": item.user_item_id,
        "reward": reward.to_dict(),
        "spent_points": reward.required_points,
        "total_points": user.total_points,
        "delivery": _delivery_payload(reward),
    }
