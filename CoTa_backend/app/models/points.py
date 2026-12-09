from datetime import date
from decimal import Decimal

from sqlalchemy import Date, ForeignKey, Numeric, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base, CreatedAtMixin
from app.models.enums import PointSource, TimeBlock, db_enum


class PointTransaction(CreatedAtMixin, Base):
    """Ledger: one row for every change to a user's points (earned or spent).

    amount = base_points x multiplier (rounded up), negative when spending.
    Exactly one of the *_id source columns is filled, matching `source`.
    """

    __tablename__ = "point_transactions"
    __table_args__ = (
        # Only one mood check-in reward per user, per day, per time block.
        # (Rows for other sources leave these NULL, and NULLs never collide.)
        UniqueConstraint("user_id", "reward_date", "time_block"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    source: Mapped[PointSource] = mapped_column(db_enum(PointSource))

    # Where the points came from. unique=True: each one pays out only once.
    # SET NULL: deleting e.g. a task later keeps the points history.
    task_id: Mapped[int | None] = mapped_column(ForeignKey("tasks.id", ondelete="SET NULL"), unique=True)
    mood_entry_id: Mapped[int | None] = mapped_column(
        ForeignKey("mood_entries.id", ondelete="SET NULL"), unique=True
    )
    grounding_session_id: Mapped[int | None] = mapped_column(
        ForeignKey("grounding_sessions.id", ondelete="SET NULL"), unique=True
    )
    user_reward_id: Mapped[int | None] = mapped_column(
        ForeignKey("user_rewards.id", ondelete="SET NULL"), unique=True
    )
    streak_reward_id: Mapped[int | None] = mapped_column(
        ForeignKey("streak_rewards.id", ondelete="SET NULL"), unique=True
    )

    base_points: Mapped[int]
    multiplier: Mapped[Decimal] = mapped_column(Numeric(3, 1), default=Decimal("1.0"), server_default="1.0")
    amount: Mapped[int]

    # Only for mood check-ins.
    reward_date: Mapped[date | None] = mapped_column(Date)
    time_block: Mapped[TimeBlock | None] = mapped_column(db_enum(TimeBlock))
