# 06 Auth, Customer Login & Tracking — Spec

## Tables
| Table | Fields |
|---|---|
| user | id, email, password_hash, role (`admin`/`customer`), name |
| shipment | id, tracking_no, customer_id, status, origin, destination, eta |
| shipment_event | id, shipment_id, status, location, note, occurred_at |

## Endpoints
| Method | Path | Auth |
|---|---|---|
| POST | `/auth/login` → `{access_token}` | none |
| GET | `/auth/me` | any user |
| GET | `/tracking/{tracking_no}` → status + events | none |
| GET | `/me/shipments` | customer |

## Security
bcrypt hashes, JWT with expiry (60 min), `JWT_SECRET` from env, generic "invalid credentials" message, no user enumeration.

## Frontend
Token kept in memory and `sessionStorage`; protected routes redirect to `/customer-login/`; timeline is an ordered list with status icons and text labels (not colour only).

## Seed
Customer `demo@onpace.example`; tracking numbers like `ONB-100001`; credentials documented as demo.

## Acceptance
Login works, tracking shows timeline, unknown number gives a friendly not-found state.
