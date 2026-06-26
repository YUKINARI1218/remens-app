"""Seed the database with the confirmed-spec reward catalog and demo data.

Idempotent: running it repeatedly will not create duplicates.
"""
from __future__ import annotations

from datetime import date, timedelta

from app import rules
from app.extensions import db
from app.models import LearningContent, Product, Reward, User, UserEvent

# Sample products with their unlocked learning videos.
_PRODUCTS = [
    ("Oil Control Face Wash", "QR-OILCONTROL-001", "基本の洗顔方法",
     "https://example.com/videos/face-wash.mp4"),
    ("Hydrating Toner", "QR-TONER-002", "保湿の極意",
     "https://example.com/videos/toner.mp4"),
    ("Vitamin C Serum", "QR-SERUM-003", "美容液の応用",
     "https://example.com/videos/serum.mp4"),
    ("UV Protection Cream", "QR-UVCREAM-004", "日焼け止めの科学",
     "https://example.com/videos/uv.mp4"),
]

# Per-reward delivery payloads (DLURL / coupon code / external form).
_DELIVERY = {
    "推し限定ボイス(全3種)": "https://example.com/download/voice-pack",
    "限定壁紙・アイコンセット": "https://example.com/download/wallpaper-set",
    "コラボ限定スキンケアグッズ": "https://forms.example.com/goods-shipping",
    "ブランド商品割引クーポン": "REMENS-COUPON-15OFF",
}


def seed_rewards() -> None:
    for entry in rules.REWARD_CATALOG:
        existing = (
            db.session.query(Reward).filter_by(reward_name=entry["reward_name"]).first()
        )
        if existing:
            continue
        db.session.add(
            Reward(
                reward_name=entry["reward_name"],
                required_points=entry["required_points"],
                item_type=entry["item_type"],
                description=entry["description"],
                delivery_payload=_DELIVERY.get(entry["reward_name"]),
            )
        )
    db.session.commit()


def seed_products() -> None:
    for name, qr_hash, video_title, video_url in _PRODUCTS:
        product = db.session.query(Product).filter_by(qr_code_hash=qr_hash).first()
        if product is None:
            product = Product(
                product_name=name, qr_code_hash=qr_hash, scan_points=rules.SCAN_POINTS
            )
            db.session.add(product)
            db.session.flush()
        if not product.contents:
            db.session.add(
                LearningContent(
                    product_id=product.product_id,
                    title=video_title,
                    video_url=video_url,
                    view_points=rules.VIDEO_POINTS,
                )
            )
    db.session.commit()


def seed_demo_user() -> None:
    user = db.session.query(User).filter_by(username="demo").first()
    if user is None:
        user = User(username="demo", total_points=1200, current_streak=12)
        user.set_password("password")
        db.session.add(user)
        db.session.flush()
        db.session.add(
            UserEvent(
                user_id=user.user_id,
                event_name="推しイベント",
                event_date=date.today() + timedelta(days=20),
                is_active=True,
            )
        )
    db.session.commit()


def seed_all() -> None:
    seed_rewards()
    seed_products()
    seed_demo_user()
