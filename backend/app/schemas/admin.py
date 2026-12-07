import re
from datetime import date
from typing import Annotated, Literal

from pydantic import AfterValidator, BaseModel, ConfigDict, StringConstraints

SubmissionType = Literal["quote", "contact", "feedback", "freight"]
SubmissionStatus = Literal["new", "read", "done"]
PostStatus = Literal["draft", "published"]

SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def _slug(v: str) -> str:
    if not SLUG_RE.match(v):
        raise ValueError("Use lowercase letters, numbers and single hyphens")
    return v


def _req(n: int):
    return Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=n)]


class StatusIn(BaseModel):
    status: SubmissionStatus


class PostIn(BaseModel):
    slug: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120), AfterValidator(_slug)]
    title: _req(200)  # type: ignore[valid-type]
    excerpt: _req(500)  # type: ignore[valid-type]
    body: _req(50000)  # type: ignore[valid-type]
    category: _req(80)  # type: ignore[valid-type]
    author_id: int
    published_at: date
    cover_alt: Annotated[str, StringConstraints(strip_whitespace=True, max_length=200)] = ""
    status: PostStatus = "draft"


class PostOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    slug: str
    title: str
    excerpt: str
    body: str
    category: str
    author_id: int
    author_name: str
    published_at: date
    cover_alt: str
    status: str


class AuthorOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str


class JobIn(BaseModel):
    title: _req(160)  # type: ignore[valid-type]
    location: _req(120)  # type: ignore[valid-type]
    type: _req(60)  # type: ignore[valid-type]
    description: _req(5000)  # type: ignore[valid-type]
    apply_email: Annotated[
        str,
        StringConstraints(
            strip_whitespace=True, min_length=1, max_length=160, pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]{2,}$"
        ),
    ]
    is_open: bool = True


class JobOut(JobIn):
    model_config = ConfigDict(from_attributes=True)
    id: int
