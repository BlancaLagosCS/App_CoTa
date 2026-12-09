from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, String, Text, UniqueConstraint, func
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class Reward(Base):
    """Rewards catalog: available from unlock_level, bought with points."""

    __tablename__ = "rewards"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(150))
    description: Mapped[str | None] = mapped_column(Text)
    unlock_level: Mapped[int] = mapped_column(default=1, server_default="1")
    cost: Mapped[int]


class UserReward(Base):
    """A reward a user has bought. A user can buy each reward only once."""

    __tablename__ = "user_rewards"
    __table_args__ = (UniqueConstraint("user_id", "reward_id"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    reward_id: Mapped[int] = mapped_column(ForeignKey("rewards.id", ondelete="RESTRICT"))
    obtained_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
