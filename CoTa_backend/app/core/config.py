"""App settings, read from the .env file (similar to Laravel's config/database.php)."""
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy import URL

# CoTa_backend/.env, found no matter which folder the server is started from.
ENV_FILE = Path(__file__).resolve().parents[2] / ".env"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=ENV_FILE, env_file_encoding="utf-8")

    # Each field is read from the variable with the same name in upper case (DB_HOST, ...).
    db_host: str = "localhost"
    db_port: int = 3306
    db_name: str = "cota_app"
    db_user: str = "root"
    db_password: str = ""

    # JWT and session settings (read from JWT_SECRET_KEY, etc. in .env).
    jwt_secret_key: str
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    refresh_token_expire_days: int = 30

    @property
    def database_url(self) -> URL:
        """Connection URL for SQLAlchemy, using the PyMySQL driver."""
        return URL.create(
            drivername="mysql+pymysql",
            username=self.db_user,
            password=self.db_password or None,
            host=self.db_host,
            port=self.db_port,
            database=self.db_name,
            query={"charset": "utf8mb4"},  # full Unicode support: accents, ñ and emojis
        )


settings = Settings()
