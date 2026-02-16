# Laravel 12 + Next.js 16.1 Secure Auth Integration

This project demonstrates a secure Laravel Sanctum + Next.js integration that **does not store auth tokens in localStorage**.

## Security Remediation Implemented

1. **Immediate actions**
   - Auth data is stored in server-managed `httpOnly` cookies (Laravel session + Sanctum stateful auth).
   - Session refresh endpoint (`POST /api/auth/refresh`) rotates session identifiers.
   - Session expiry checks are enforced via middleware (`session.expiry`).

2. **Long-term architecture**
   - Backend sets/rotates secure cookie state (`SESSION_SECURE_COOKIE=true`, same-site controls).
   - Frontend performs authenticated requests using `credentials: 'include'` and preloads CSRF cookie.

## Structure

- `backend/` — Laravel 12 oriented API setup with Sanctum.
- `frontend/` — Next.js 16.1 app-router frontend.

## Backend Notes (Laravel 12)

- Uses Sanctum stateful SPA flow and web guard.
- CORS credentials enabled for frontend domain.
- Auth endpoints:
  - `POST /api/auth/login`
  - `POST /api/auth/logout`
  - `POST /api/auth/refresh`
  - `GET /api/auth/session`
  - `GET /api/me`

## Frontend Notes (Next.js 16.1)

- No localStorage/sessionStorage token handling.
- `frontend/lib/api.ts` always sends `credentials: 'include'`.
- Login initializes CSRF cookie via `/sanctum/csrf-cookie` before posting credentials.
- `middleware.ts` protects `/dashboard` by validating backend session.

## Reference docs

- https://laravel.com/docs/12.x/sanctum
- https://charlie2code.com/blog/integrating-laravel-sanctum-with-nextjs-ssr-key-points
