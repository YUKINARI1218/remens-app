"""Tests for the monthly rank-judge batch (2. ランクアップ条件)."""
from app.extensions import db
from app.models import User
from app import rules
from app.services.ranks import judge_all_users


def test_rank_thresholds(app):
    bronze = User(username="b", current_streak=99)
    silver = User(username="s", current_streak=100)
    gold = User(username="g", current_streak=365)
    for u in (bronze, silver, gold):
        u.set_password("pw")
        db.session.add(u)
    db.session.commit()

    summary = judge_all_users()

    assert db.session.get(User, bronze.user_id).user_rank == rules.RANK_BRONZE
    assert db.session.get(User, silver.user_id).user_rank == rules.RANK_SILVER
    assert db.session.get(User, gold.user_id).user_rank == rules.RANK_GOLD
    assert summary["changed"] == 2  # silver + gold moved off the bronze default


def test_rank_for_streak_helper():
    assert rules.rank_for_streak(0) == rules.RANK_BRONZE
    assert rules.rank_for_streak(99) == rules.RANK_BRONZE
    assert rules.rank_for_streak(100) == rules.RANK_SILVER
    assert rules.rank_for_streak(364) == rules.RANK_SILVER
    assert rules.rank_for_streak(365) == rules.RANK_GOLD
