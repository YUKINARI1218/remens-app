"""Monthly rank-judging batch (2. ランクアップ条件).

Runs on the 1st of each month at 00:00 JST (scheduled via cron / `flask rank-judge`).
Determines each user's rank from their continuous-achievement day count
(current_streak) and the thresholds in the spec. The result applies for the
following month.

排他制御: each user row is locked while its rank is updated so a concurrent
point-earning/spending request cannot interleave with the batch.
"""
from __future__ import annotations

from app import rules
from app.extensions import db
from app.models import User


def judge_all_users() -> dict:
    """Recalculate ranks for every active user. Returns a summary."""
    users = db.session.query(User).filter_by(deleted_at=None).all()
    changed = 0
    distribution = {rules.RANK_BRONZE: 0, rules.RANK_SILVER: 0, rules.RANK_GOLD: 0}

    for u in users:
        # Re-fetch with a row lock to avoid clobbering concurrent balance updates.
        locked = (
            db.session.query(User)
            .filter_by(user_id=u.user_id)
            .with_for_update()
            .first()
        )
        new_rank = rules.rank_for_streak(locked.current_streak)
        if locked.user_rank != new_rank:
            locked.user_rank = new_rank
            changed += 1
        distribution[new_rank] = distribution.get(new_rank, 0) + 1

    db.session.commit()
    return {"processed": len(users), "changed": changed, "distribution": distribution}
