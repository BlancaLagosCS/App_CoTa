from datetime import date

from sqlalchemy import Date, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base, CreatedAtMixin


class Gender(Base):
    __tablename__ = "genders"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(50), unique=True)


class User(CreatedAtMixin, Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    gender_id: Mapped[int | None] = mapped_column(ForeignKey("genders.id", ondelete="SET NULL"))
    name: Mapped[str] = mapped_column(String(100))
    email: Mapped[str] = mapped_column(String(150), unique=True)
    # NULL only for users who sign in with Google (planned for later).
    password_hash: Mapped[str | None] = mapped_column(String(255))
    google_id: Mapped[str | None] = mapped_column(String(255), unique=True)
    birth_date: Mapped[date | None] = mapped_column(Date)

    # Progress. The level is based on total_points_earned, so spending points never lowers it.
    level: Mapped[int] = mapped_column(default=1, server_default="1")
    points_balance: Mapped[int] = mapped_column(default=0, server_default="0")
    total_points_earned: Mapped[int] = mapped_column(default=0, server_default="0")

    # Streaks (see streak_days for the full history).
    current_streak: Mapped[int] = mapped_column(default=0, server_default="0")
    longest_streak: Mapped[int] = mapped_column(default=0, server_default="0")
    last_streak_date: Mapped[date | None] = mapped_column(Date)
