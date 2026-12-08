"""Database connection: the engine, the session factory and the get_db() helper for routes."""
from collections.abc import Iterator

from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

from app.core.config import settings

# The engine manages a pool of connections to MySQL.
# pool_pre_ping checks a connection is still alive before using it
# (MySQL closes idle connections after a while).
engine = create_engine(settings.database_url, pool_pre_ping=True)

# Each request gets its own Session: a "conversation" with the database.
SessionLocal = sessionmaker(bind=engine, autoflush=False)


def get_db() -> Iterator[Session]:
    """Give a route a database session and always close it afterwards.

    Use it in a route like this:  def my_route(db: Session = Depends(get_db)): ...
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
