from datetime import datetime, timezone

from app.extensions import db


class HabitLog(db.Model):
    __tablename__ = "habit_logs"

    log_id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.user_id"), nullable=False)
    product_id = db.Column(
        db.Integer, db.ForeignKey("products.product_id"), nullable=True
    )
    scan_date = db.Column(db.Date, nullable=False)
    is_achieved = db.Column(db.Boolean, nullable=False, default=True)


class VideoViewLog(db.Model):
    __tablename__ = "video_view_logs"

    view_log_id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.user_id"), nullable=False)
    content_id = db.Column(
        db.Integer, db.ForeignKey("learning_contents.content_id"), nullable=False
    )
    viewed_at = db.Column(
        db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc)
    )


class PointTransaction(db.Model):
    """Append-only ledger of every point change (付与・消費)."""

    __tablename__ = "point_transactions"

    transaction_id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.user_id"), nullable=False)
    amount = db.Column(db.Integer, nullable=False)  # +付与 / -消費
    transaction_type = db.Column(db.String(30), nullable=False)
    created_at = db.Column(
        db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc)
    )

    def to_dict(self) -> dict:
        return {
            "transaction_id": self.transaction_id,
            "amount": self.amount,
            "transaction_type": self.transaction_type,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }
