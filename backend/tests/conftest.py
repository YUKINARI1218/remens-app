import pytest
from flask_jwt_extended import create_access_token

from app import create_app
from app.extensions import db
from app.models import LearningContent, Product, Reward, User
from app import rules
from config import TestConfig


@pytest.fixture
def app():
    app = create_app(TestConfig)
    with app.app_context():
        db.create_all()
        _seed_minimal()
        yield app
        db.session.remove()
        db.drop_all()


@pytest.fixture
def client(app):
    return app.test_client()


def _seed_minimal():
    product = Product(
        product_name="Test Wash", qr_code_hash="QR-TEST-001", scan_points=50
    )
    db.session.add(product)
    db.session.flush()
    db.session.add(
        LearningContent(
            product_id=product.product_id,
            title="基本の洗顔",
            video_url="https://example.com/v.mp4",
            view_points=10,
        )
    )
    db.session.add(
        Reward(
            reward_name="限定壁紙・アイコンセット",
            required_points=300,
            item_type=rules.ITEM_DIGITAL,
            description="壁紙",
            delivery_payload="https://example.com/dl",
        )
    )
    db.session.commit()


@pytest.fixture
def user(app):
    u = User(username="tester", total_points=0, current_streak=0)
    u.set_password("pw")
    db.session.add(u)
    db.session.commit()
    return u


def auth_headers(user):
    token = create_access_token(
        identity=str(user.user_id), additional_claims={"user_type": "user"}
    )
    return {"Authorization": f"Bearer {token}"}
