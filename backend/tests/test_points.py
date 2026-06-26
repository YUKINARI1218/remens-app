"""Tests for the point-award endpoints (Postman 観点 ①②③)."""
from app.extensions import db
from app.models import HabitLog, PointTransaction, User
from app import rules
from tests.conftest import auth_headers


def test_scan_awards_50_points(client, user):
    res = client.post(
        "/api/scan", json={"qr_code_hash": "QR-TEST-001"}, headers=auth_headers(user)
    )
    assert res.status_code == 201
    body = res.get_json()
    assert body["awarded_points"] == 50
    assert body["total_points"] == 50
    assert body["unlocked_content"]["title"] == "基本の洗顔"


def test_scan_second_time_same_day_is_rejected(client, user):
    headers = auth_headers(user)
    first = client.post("/api/scan", json={"qr_code_hash": "QR-TEST-001"}, headers=headers)
    assert first.status_code == 201
    second = client.post("/api/scan", json={"qr_code_hash": "QR-TEST-001"}, headers=headers)
    assert second.status_code == 409
    assert second.get_json()["error"]["code"] == "daily_limit_reached"
    # balance unchanged after the rejected second scan
    assert db.session.get(User, user.user_id).total_points == 50


def test_scan_invalid_qr_returns_404(client, user):
    res = client.post(
        "/api/scan", json={"qr_code_hash": "NOPE"}, headers=auth_headers(user)
    )
    assert res.status_code == 404


def test_video_view_awards_10_points(client, user):
    res = client.post("/api/videos/1/view", headers=auth_headers(user))
    assert res.status_code == 201
    assert res.get_json()["awarded_points"] == 10


def test_video_view_second_time_rejected_but_logged(client, user):
    headers = auth_headers(user)
    client.post("/api/videos/1/view", headers=headers)
    res = client.post("/api/videos/1/view", headers=headers)
    assert res.status_code == 409
    # every view is logged even when no points are awarded
    from app.models import VideoViewLog

    assert db.session.query(VideoViewLog).filter_by(user_id=user.user_id).count() == 2


def test_habit_log_awards_20_and_records_db(client, user):
    res = client.post("/api/habit-logs", json={}, headers=auth_headers(user))
    assert res.status_code == 201
    body = res.get_json()
    assert body["awarded_points"] == 20
    assert body["current_streak"] == 1
    assert db.session.query(HabitLog).filter_by(user_id=user.user_id).count() == 1


def test_silver_rank_multiplier_is_floored(client, app):
    """50pt * 1.2 = 60.0 ; 20pt * 1.2 = 24.0 (floor applies system-wide)."""
    u = User(username="silver", total_points=0, user_rank=rules.RANK_SILVER)
    u.set_password("pw")
    db.session.add(u)
    db.session.commit()

    res = client.post(
        "/api/scan", json={"qr_code_hash": "QR-TEST-001"}, headers=auth_headers(u)
    )
    assert res.get_json()["awarded_points"] == 60


def test_requires_authentication(client):
    res = client.post("/api/scan", json={"qr_code_hash": "QR-TEST-001"})
    assert res.status_code == 401
