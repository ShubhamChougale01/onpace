import time
from collections import defaultdict, deque
from threading import Lock

from fastapi import HTTPException, Request

from app.core.config import get_settings


class RateLimiter:
    """Sliding-window limiter, in memory (single process — fine for the prototype)."""

    def __init__(self, limit: int, window: float = 60.0) -> None:
        self.limit = limit
        self.window = window
        self._hits: dict[str, deque[float]] = defaultdict(deque)
        self._lock = Lock()

    def allow(self, key: str) -> bool:
        now = time.monotonic()
        with self._lock:
            q = self._hits[key]
            while q and now - q[0] >= self.window:
                q.popleft()
            if len(q) >= self.limit:
                return False
            q.append(now)
            return True

    def reset(self) -> None:
        with self._lock:
            self._hits.clear()


form_limiter = RateLimiter(limit=5, window=60.0)
login_limiter = RateLimiter(limit=get_settings().login_rate_limit, window=60.0)


def client_ip(request: Request) -> str:
    return request.client.host if request.client else "unknown"


def limit_forms(request: Request) -> None:
    if not form_limiter.allow(client_ip(request)):
        raise HTTPException(status_code=429, detail="Too many submissions. Please wait a minute and try again.")
