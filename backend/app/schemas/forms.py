"""Form payloads. Rules mirror doc/prototype/05-forms-submissions/spec.md and frontend/src/lib/formSchemas.ts."""

import re
from typing import Annotated

from pydantic import AfterValidator, BaseModel, ConfigDict, Field, StringConstraints

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]{2,}$")
PHONE_RE = re.compile(r"^[0-9+()\-.\s]{7,40}$")

SERVICES = (
    "ltl",
    "ftl",
    "expedited",
    "dedicated",
    "warehousing",
    "other",
)


def _email(v: str) -> str:
    if not EMAIL_RE.match(v):
        raise ValueError("Enter a valid email address")
    return v.lower()


def _phone(v: str) -> str:
    if not PHONE_RE.match(v) or sum(c.isdigit() for c in v) < 7:
        raise ValueError("Enter a valid phone number")
    return v


def _text(max_length: int, *, required: bool = True):
    """Stripped string; required fields must be non-empty."""
    return StringConstraints(strip_whitespace=True, min_length=1 if required else 0, max_length=max_length)


Email = Annotated[str, _text(254), AfterValidator(_email)]
Phone = Annotated[str, _text(40), AfterValidator(_phone)]
Name = Annotated[str, _text(120)]
Person = Annotated[str, _text(80)]
Place = Annotated[str, _text(200)]
Optional160 = Annotated[str, _text(160, required=False)]
LongText = Annotated[str, _text(4000)]
OptionalLongText = Annotated[str, _text(4000, required=False)]


class FormBase(BaseModel):
    model_config = ConfigDict(extra="ignore")
    # Honeypot: real users never see or fill this field.
    website: str = Field(default="", max_length=500)

    @property
    def is_spam(self) -> bool:
        return bool(self.website.strip())


class QuoteIn(FormBase):
    name: Name
    email: Email
    moving_from: Place
    moving_to: Place
    message: OptionalLongText = ""
    source_page: Annotated[str, StringConstraints(strip_whitespace=True, max_length=300)] = ""
    referrer: Annotated[str, StringConstraints(strip_whitespace=True, max_length=500)] = ""


class ContactIn(FormBase):
    first_name: Person
    last_name: Person
    email: Email
    phone: Phone
    organization: Optional160 = ""
    request: LongText


class FeedbackIn(FormBase):
    first_name: Person
    last_name: Person
    email: Email
    subject: Place
    message: LongText


class FreightIn(FormBase):
    name: Name
    email: Email
    phone: Phone
    organization: Optional160 = ""
    pickup: Place
    dropoff: Place
    weight: Annotated[str, _text(60)]
    service: Annotated[str, _text(80), AfterValidator(lambda v: _one_of(v, SERVICES))]
    notes: OptionalLongText = ""


def _one_of(v: str, allowed: tuple[str, ...]) -> str:
    if v not in allowed:
        raise ValueError("Choose a service from the list")
    return v


class Created(BaseModel):
    id: int
