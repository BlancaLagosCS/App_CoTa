from sqlalchemy import ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base, CreatedAtMixin


class GroundingExercise(Base):
    """Grounding exercises catalog: suggested on low moods and available from the menu."""

    __tablename__ = "grounding_exercises"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    content: Mapped[str] = mapped_column(Text)
    duration_minutes: Mapped[int | None]


class GroundingSession(CreatedAtMixin, Base):
    """One time a user completed a grounding exercise."""

    __tablename__ = "grounding_sessions"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    exercise_id: Mapped[int] = mapped_column(ForeignKey("grounding_exercises.id", ondelete="RESTRICT"))
    # The user's latest mood at that moment (decides the points multiplier).
    mood_entry_id: Mapped[int | None] = mapped_column(ForeignKey("mood_entries.id", ondelete="SET NULL"))
