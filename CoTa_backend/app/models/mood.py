from decimal import Decimal

from sqlalchemy import CheckConstraint, ForeignKey, Numeric, SmallInteger, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base, CreatedAtMixin


class Mood(Base):
    """The 5 faces of the mood check-in. Score 1 is the lowest mood."""

    __tablename__ = "moods"
    __table_args__ = (CheckConstraint("score BETWEEN 1 AND 5", name="score_range"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(50))
    score: Mapped[int] = mapped_column(SmallInteger, unique=True)
    # Low moods (scores 1-2) trigger grounding suggestions.
    is_low: Mapped[bool] = mapped_column(default=False, server_default="0")
    # Points multiplier for tasks and grounding: x2.0 (score 1), x1.5 (score 2), x1.0 (3-5).
    points_multiplier: Mapped[Decimal] = mapped_column(Numeric(3, 1), default=Decimal("1.0"), server_default="1.0")
    icon: Mapped[str | None] = mapped_column(String(100))


class Emotion(CreatedAtMixin, Base):
    """Words that describe a mood. user_id NULL = default word; filled = a user's custom word."""

    __tablename__ = "emotions"
    __table_args__ = (UniqueConstraint("mood_id", "user_id", "name"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    mood_id: Mapped[int] = mapped_column(ForeignKey("moods.id", ondelete="RESTRICT"))
    user_id: Mapped[int | None] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    name: Mapped[str] = mapped_column(String(100))


class MoodEntry(CreatedAtMixin, Base):
    """One answer to the mood check-in."""

    __tablename__ = "mood_entries"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    mood_id: Mapped[int] = mapped_column(ForeignKey("moods.id", ondelete="RESTRICT"))
    # NULL when the user skipped the word step.
    emotion_id: Mapped[int | None] = mapped_column(ForeignKey("emotions.id", ondelete="SET NULL"))
    note: Mapped[str | None] = mapped_column(Text)
