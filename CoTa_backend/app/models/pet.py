from sqlalchemy import ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base, CreatedAtMixin
from app.models.enums import DialogueDrinkType, DrinkType, db_enum


class Pet(CreatedAtMixin, Base):
    __tablename__ = "pets"

    id: Mapped[int] = mapped_column(primary_key=True)
    # unique=True: each user has exactly one pet.
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    name: Mapped[str] = mapped_column(String(100))
    # Also decides how points are shown: gotitas (cup), coffee beans or tea leaves.
    drink_type: Mapped[DrinkType] = mapped_column(
        db_enum(DrinkType), default=DrinkType.CUP, server_default=DrinkType.CUP.value
    )
    skin: Mapped[str | None] = mapped_column(String(100))
    state: Mapped[str | None] = mapped_column(String(50))


class PetDialogue(Base):
    """Lines the pet can say. Shared by all users, so they live in their own table."""

    __tablename__ = "pet_dialogues"

    id: Mapped[int] = mapped_column(primary_key=True)
    drink_type: Mapped[DialogueDrinkType] = mapped_column(
        db_enum(DialogueDrinkType),
        default=DialogueDrinkType.ANY,
        server_default=DialogueDrinkType.ANY.value,
    )
    # When the line is used, e.g. "greeting", "task_done", "low_mood".
    context: Mapped[str] = mapped_column(String(50))
    text: Mapped[str] = mapped_column(Text)
    min_level: Mapped[int] = mapped_column(default=1, server_default="1")
