from datetime import date
from typing import Any

from pydantic import BaseModel, ConfigDict


class ORM(BaseModel):
    model_config = ConfigDict(from_attributes=True)


class ServiceLink(ORM):
    slug: str
    path: str
    icon: str
    nav_title: str


class ServiceGroupOut(ORM):
    slug: str
    title: str
    services: list[ServiceLink]


class ServiceSummary(ServiceLink):
    group: str
    summary: str


class FaqOut(ORM):
    id: int
    question: str
    answer: str
    scope: str


class ServiceOut(ServiceLink):
    group: str
    hero_title: str
    hero_sub: str
    summary: str
    sections: dict[str, Any]
    meta_title: str
    meta_desc: str
    faqs: list[FaqOut]


class IndustryOut(ORM):
    slug: str
    title: str
    icon: str
    blurb: str
    bullets: list[Any]


class PolicyOut(ORM):
    slug: str
    title: str
    body: dict[str, Any]


class AuthorOut(ORM):
    name: str
    bio: str


class PostSummary(ORM):
    slug: str
    title: str
    excerpt: str
    category: str
    published_at: date
    cover_alt: str
    author: AuthorOut


class PostOut(PostSummary):
    body: str


class PostPage(BaseModel):
    items: list[PostSummary]
    page: int
    page_size: int
    total: int
    categories: list[str]


class JobOut(ORM):
    id: int
    title: str
    location: str
    type: str
    description: str
    apply_email: str


class JobsOut(BaseModel):
    items: list[JobOut]
    empty_state: bool
