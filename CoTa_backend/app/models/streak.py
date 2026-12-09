from datetime import date

from sqlalchemy import Date, ForeignKey, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base, CreatedAtMixin
from app.models.enums import StreakRewardType, db_enum


class StreakDay(CreatedAtMixin, Base):
    """A day that counted for the user's streak (a task or grounding exercise was completed).

    A streak day runs 5:00 to 2:30; 2:30-4:59 is a rest window that counts for no day.
    """

    __tablename__ = "streak_days"
    __table_args__ = (UniqueConstraint("user_id", "streak_date"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    streak_date: Mapped[date] = mapped_column(Date)


class StreakReward(CreatedAtMixin, Base):
    """A streak milestone reached: day 3 (+5 points), every 21 days (+15 points or a protector)."""

    __tablename__ = "streak_rewards"
    __table_args__ = (UniqueConstraint("user_id", "streak_start_date", "milestone_day"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    streak_start_date: Mapped[date] = mapped_column(Date)
    milestone_day: Mapped[int]
    reward_type: Mapped[StreakRewardType] = mapped_column(db_enum(StreakRewardType))
