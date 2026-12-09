from datetime import datetime

from sqlalchemy import CheckConstraint, DateTime, ForeignKey, SmallInteger, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base, CreatedAtMixin


class Task(CreatedAtMixin, Base):
    __tablename__ = "tasks"
    __table_args__ = (CheckConstraint("difficulty BETWEEN 1 AND 3", name="difficulty_range"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    # The user's latest mood when the task was completed (decides the points multiplier).
    completion_mood_entry_id: Mapped[int | None] = mapped_column(
        ForeignKey("mood_entries.id", ondelete="SET NULL")
    )
    name: Mapped[str] = mapped_column(String(150))
    description: Mapped[str | None] = mapped_column(Text)
    # 1 = fácil, 2 = normal, 3 = difícil (also the base points).
    difficulty: Mapped[int] = mapped_column(SmallInteger, default=2, server_default="2")
    start_at: Mapped[datetime | None] = mapped_column(DateTime)
    deadline: Mapped[datetime | None] = mapped_column(DateTime)
    is_completed: Mapped[bool] = mapped_column(default=False, server_default="0")
    completed_at: Mapped[datetime | None] = mapped_column(DateTime)
