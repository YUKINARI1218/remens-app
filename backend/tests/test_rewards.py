"""Tests for reward exchange (Postman 観点 ④)."""
from app.extensions import db
from app.models import Reward, User, UserItem
from app import rules
from tests.conftest import auth_headers


def _reward_id():
    return db.session.query(Reward).filter_by(reward_name="限定壁紙・アイコンセット").first().reward_id


def test_exchange_deducts_balance(client, app):
    u = User(username="rich", total_points=500)
    u.set_password("pw")
    db.session.add(u)
    db.session.commit()

    res = client.post(
        f"/api/rewards/{_reward_id()}/exchange", headers=auth_headers(u)
    )
    assert res.status_code == 201
    body = res.get_json()
    assert body["spent_points"] == 300
    assert body["total_points"] == 200
    assert body["delivery"]["download_url"] == "https://example.com/dl"
    assert db.session.query(UserItem).filter_by(user_id=u.user_id).count() == 1


def test_exchange_insufficient_points_rejected(client, app):
    u = User(username="poor", total_points=100)
    u.set_password("pw")
    db.session.add(u)
    db.session.commit()

    res = client.post(
        f"/api/rewards/{_reward_id()}/exchange", headers=auth_headers(u)
    )
    assert res.status_code == 409
    assert res.get_json()["error"]["code"] == "insufficient_points"
    # no balance change, no item granted (rolled back)
    assert db.session.get(User, u.user_id).total_points == 100
    assert db.session.query(UserItem).filter_by(user_id=u.user_id).count() == 0


def test_digital_item_cannot_be_exchanged_twice(client, app):
    u = User(username="dupe", total_points=1000)
    u.set_password("pw")
    db.session.add(u)
    db.session.commit()
    headers = auth_headers(u)

    first = client.post(f"/api/rewards/{_reward_id()}/exchange", headers=headers)
    assert first.status_code == 201
    second = client.post(f"/api/rewards/{_reward_id()}/exchange", headers=headers)
    assert second.status_code == 409
    assert second.get_json()["error"]["code"] == "already_owned"
