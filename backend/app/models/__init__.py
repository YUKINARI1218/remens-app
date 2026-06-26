"""SQLAlchemy models mapping the ER diagram (外部設計) tables.

Column names match the ER diagram so the schema stays consistent with the
shared design. Timestamps are stored in UTC; the JST daily boundary is applied
in the service layer (see app/utils/timezone.py).
"""
from app.models.user import User
from app.models.catalog import Product, LearningContent
from app.models.logs import HabitLog, VideoViewLog, PointTransaction
from app.models.reward import Reward, UserItem
from app.models.character import Character, CharacterDialogue
from app.models.misc import UserEvent, AdminUser, Notification

__all__ = [
    "User",
    "Product",
    "LearningContent",
    "HabitLog",
    "VideoViewLog",
    "PointTransaction",
    "Reward",
    "UserItem",
    "Character",
    "CharacterDialogue",
    "UserEvent",
    "AdminUser",
    "Notification",
]
