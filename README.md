# Asian Foods Frontend

Next.js frontend for the Asian Foods restaurant app.

## Requirements

- Node.js 22
- Backend API URL

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Production Environment

For Vercel or another Next.js host, set:

- `NEXT_PUBLIC_API_URL=/api`
- `NEXT_INTERNAL_API_URL=https://your-backend-domain/api`

The app rewrites `/api/*` requests to the backend so the browser can keep using same-origin API calls.

## Checks

```bash
npm run lint
npm run test
npm run build
```
