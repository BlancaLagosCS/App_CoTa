"""Entry point of the CoTa API. Run it with:  uvicorn app.main:app --reload"""
from fastapi import Depends, FastAPI, HTTPException
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.api.routes.auth import router as auth_router
from app.db.session import get_db

app = FastAPI(title="CoTa API")
app.include_router(auth_router)


@app.get("/health/db")
def health_db(db: Session = Depends(get_db)) -> dict:
    """Check that the API can reach the database, and say which server and database it is."""
    try:
        database, version = db.execute(text("SELECT DATABASE(), VERSION()")).one()
    except SQLAlchemyError as exc:
        # 503 = "service unavailable": the API is up, but the database is not reachable.
        raise HTTPException(status_code=503, detail=f"Database connection failed: {exc}") from exc
    return {"status": "connected", "database": database, "server_version": version}
