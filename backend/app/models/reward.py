from datetime import datetime, timezone

from app.extensions import db
from app import rules


class Reward(db.Model):
    __tablename__ = "rewards"

    reward_id = db.Column(db.Integer, primary_key=True)
    reward_name = db.Column(db.String(255), nullable=False)
    required_points = db.Column(db.Integer, nullable=False)
    # 必要ランク制限 (nullable = ランク制限なし)
    required_rank = db.Column(db.String(20), nullable=True)
    item_type = db.Column(db.String(30), nullable=False)
    # 交換確定後に表示する内容: DLURL / シリアル / クーポンコード / 外部フォームURL
    description = db.Column(db.String(500), nullable=True)
    delivery_payload = db.Column(db.String(500), nullable=True)
    deleted_at = db.Column(db.DateTime, nullable=True)

    def to_dict(self) -> dict:
        return {
            "reward_id": self.reward_id,
            "reward_name": self.reward_name,
            "required_points": self.required_points,
            "required_rank": self.required_rank,
            "item_type": self.item_type,
            "description": self.description,
        }


class UserItem(db.Model):
    """A reward a user has exchanged for (所持アイテム)."""

    __tablename__ = "user_items"

    user_item_id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.user_id"), nullable=False)
    reward_id = db.Column(
        db.Integer, db.ForeignKey("rewards.reward_id"), nullable=False
    )
    quantity = db.Column(db.Integer, nullable=False, default=1)
    # unlocked / applied / shipped 等。体験型は応募登録済みを表す。
    exchange_status = db.Column(db.String(30), nullable=False, default="unlocked")
    acquired_at = db.Column(
        db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc)
    )
    used_at = db.Column(db.DateTime, nullable=True)

    reward = db.relationship("Reward", lazy="joined")

    def to_dict(self) -> dict:
        return {
            "user_item_id": self.user_item_id,
            "reward_id": self.reward_id,
            "reward_name": self.reward.reward_name if self.reward else None,
            "item_type": self.reward.item_type if self.reward else None,
            "quantity": self.quantity,
            "exchange_status": self.exchange_status,
            "acquired_at": self.acquired_at.isoformat() if self.acquired_at else None,
        }
