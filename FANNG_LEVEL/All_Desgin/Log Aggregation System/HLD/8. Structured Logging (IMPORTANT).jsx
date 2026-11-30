8. Structured Logging (IMPORTANT)

BAD:

payment failed user 12

GOOD:

{
  "service":"payment-service",
  "userId":12,
  "status":"failed",
  "timestamp":"2026-05-09"
}

Structured logs easier to search.

Usually JSON format.