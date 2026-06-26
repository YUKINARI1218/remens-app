"""Business rule constants from the confirmed specification (確定版定義書).

The PDF is the authoritative source. All point values, rank thresholds, and
multipliers are defined here so there is a single source of truth and no
表記揺れ (value drift) across the codebase.
"""
from __future__ import annotations

import math

# --- ① Point award amounts (base, before rank multiplier) ---------------
SCAN_POINTS = 50       # 商品QRコードスキャン: 1回50pt
VIDEO_POINTS = 10      # メイク動画視聴: 1回10pt
HABIT_LOG_POINTS = 20  # スキンケア習慣化ログ: 1日20pt

# transaction_type values stored in point_transactions
TX_SCAN = "scan"
TX_VIDEO = "video_view"
TX_HABIT = "habit_log"
TX_EXCHANGE = "exchange"

# --- ② Ranks --------------------------------------------------------------
RANK_BRONZE = "bronze"
RANK_SILVER = "silver"
RANK_GOLD = "gold"

# 昇格条件: シルバー=100日以上, ゴールド=365日以上 (継続達成日数 = current_streak)
RANK_THRESHOLDS = {
    RANK_GOLD: 365,
    RANK_SILVER: 100,
    RANK_BRONZE: 0,
}

# ポイント倍率: ブロンズ1.0 / シルバー1.2 / ゴールド1.5
RANK_MULTIPLIERS = {
    RANK_BRONZE: 1.0,
    RANK_SILVER: 1.2,
    RANK_GOLD: 1.5,
}

# Display labels (Japanese) for the frontend.
RANK_LABELS = {
    RANK_BRONZE: "ブロンズ",
    RANK_SILVER: "シルバー",
    RANK_GOLD: "ゴールド",
}


def rank_for_streak(streak_days: int) -> str:
    """Return the rank key for a given continuous-achievement day count."""
    if streak_days >= RANK_THRESHOLDS[RANK_GOLD]:
        return RANK_GOLD
    if streak_days >= RANK_THRESHOLDS[RANK_SILVER]:
        return RANK_SILVER
    return RANK_BRONZE


def apply_rank_multiplier(base_points: int, rank: str) -> int:
    """Apply the rank multiplier with system-wide floor rounding (一律切り捨て)."""
    multiplier = RANK_MULTIPLIERS.get(rank, 1.0)
    return math.floor(base_points * multiplier)


# --- ③ Reward catalog (seed data, exact values from 第3項 table) ----------
# item_type drives the delivery flow after a successful exchange.
ITEM_DIGITAL = "digital"      # 即時付与・解放 (ボイス/壁紙)
ITEM_EXPERIENCE = "experience"  # 応募・抽選登録 (掛け捨て)
ITEM_REAL_GOODS = "real_goods"  # 外部フォーム誘導 (配送先入力)
ITEM_COUPON = "coupon"          # クーポンコード即時表示

REWARD_CATALOG = [
    {
        "reward_name": "推し限定ボイス(全3種)",
        "required_points": 500,
        "item_type": ITEM_DIGITAL,
        "description": "アプリ内での音声ナビのアンロック",
    },
    {
        "reward_name": "限定壁紙・アイコンセット",
        "required_points": 300,
        "item_type": ITEM_DIGITAL,
        "description": "スマホ用デジタルデータ配布",
    },
    {
        "reward_name": "オンラインイベント参加権",
        "required_points": 2000,
        "item_type": ITEM_EXPERIENCE,
        "description": "推し出演の限定配信視聴チケット（落選時のポイント返還なし・掛け捨て）",
    },
    {
        "reward_name": "リアルイベント優先応募権",
        "required_points": 1000,
        "item_type": ITEM_EXPERIENCE,
        "description": "リアルイベントの抽選確率アップ（落選時のポイント返還なし・掛け捨て）",
    },
    {
        "reward_name": "コラボ限定スキンケアグッズ",
        "required_points": 3000,
        "item_type": ITEM_REAL_GOODS,
        "description": "オリジナルポーチ/タオル等",
    },
    {
        "reward_name": "ブランド商品割引クーポン",
        "required_points": 1500,
        "item_type": ITEM_COUPON,
        "description": "公式通販サイトで使える割引コード",
    },
]
