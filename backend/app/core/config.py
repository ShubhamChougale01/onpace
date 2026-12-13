from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=(".env", "../.env"), extra="ignore")

    database_url: str = "sqlite:///./onpace.db"
    jwt_secret: str = "change-me"
    jwt_expire_minutes: int = 60
    login_rate_limit: int = 10  # sign-in attempts per minute per IP; raise only for automated test runs
    admin_email: str = "admin@onpace.example"
    admin_password: str = "change-me"
    # SMTP is a documented stub: nothing sends email yet (see .env.example).
    smtp_host: str = ""
    smtp_port: int = 587
    smtp_user: str = ""
    smtp_password: str = ""
    notify_to: str = ""
    cors_origins: str = "http://localhost:5173,http://localhost:8080"

    @property
    def sqlalchemy_url(self) -> str:
        """Render hands out postgres:// URLs; SQLAlchemy needs an explicit psycopg driver."""
        url = self.database_url
        for prefix in ("postgres://", "postgresql://"):
            if url.startswith(prefix):
                return "postgresql+psycopg://" + url[len(prefix):]
        return url

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
