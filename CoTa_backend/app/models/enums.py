"""Fixed lists of values, stored as MySQL ENUM columns."""
import enum

from sqlalchemy import Enum


class DrinkType(str, enum.Enum):
    CUP = "cup"  # starter pet, points are "gotitas"
    COFFEE = "coffee"  # points are coffee beans
    TEA = "tea"  # points are tea leaves


class DialogueDrinkType(str, enum.Enum):
    ANY = "any"  # line used for every drink type
    CUP = "cup"
    COFFEE = "coffee"
    TEA = "tea"


class PointSource(str, enum.Enum):
    TASK = "task"
    MOOD_CHECK = "mood_check"
    GROUNDING = "grounding"
    REWARD_PURCHASE = "reward_purchase"
    STREAK_BONUS = "streak_bonus"


class TimeBlock(str, enum.Enum):
    MORNING = "morning"  # 5:00-12:59
    AFTERNOON = "afternoon"  # 13:00-18:59
    NIGHT = "night"  # 19:00-4:59 (0:00-4:59 counts for the previous day)


class StreakRewardType(str, enum.Enum):
    POINTS = "points"
    STREAK_PROTECTOR = "streak_protector"


def db_enum(enum_class: type[enum.Enum]) -> Enum:
    """Store the enum's lowercase *values* ('coffee'), not its member names ('COFFEE')."""
    return Enum(enum_class, values_callable=lambda members: [m.value for m in members])
