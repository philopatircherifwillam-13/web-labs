# CSE343 Web Development — Lab 10: Docker, Railway & GitHub Actions CI/CD

**Name:** Philopatir Sherif William  
**ID:** 24P0083

## Contents
- `app.js` — Express app exporting routes & middleware (`GET /api/health`, `/api/courses`, CORS via `CLIENT_URL`)
- `server.js` — Connects Mongoose via `process.env.MONGO_URI` and listens on `process.env.PORT` (`0.0.0.0`)
- `models/Course.js` & `routes/courseRouter.js` — Mongoose schema and Express Router CRUD endpoints
- `app.test.js` — Jest + Supertest automated test suite
- `Dockerfile`, `.dockerignore`, `compose.yaml`, `README.Docker.md` — Containerization & MongoDB multi-container setup
- `.github/workflows/ci.yml` — GitHub Actions CI workflow (`npm ci`, `npm test`, `docker build -t course-api .`)
- `public/index.html` — Live API health & readiness dashboard

## Running Locally
```bash
npm install
npm test
npm start
```

## Docker & Docker Compose
```bash
docker build -t course-api .
docker run -p 5000:5000 course-api
# or with MongoDB:
docker compose up --build
```

## Deploying on Railway
1. Go to [railway.com](https://railway.com) and sign in with GitHub.
2. Click **New Project → Deploy from GitHub repo** and select `philopatircherifwillam-13/web-labs`.
3. Under **Settings → Source**, set **Root Directory** to `/lab10`.
4. Click **+ New → Database → MongoDB**.
5. In the backend service **Variables**, add:
   - `MONGO_URI=${{MongoDB.MONGO_URL}}`
   - `CLIENT_URL=https://<your-frontend-domain>` (optional when deploying a React frontend)
6. In **Settings**, enable **Wait for CI** so Railway only deploys when GitHub Actions passes.
7. Under **Settings → Networking**, click **Generate Domain** and verify `https://<your-domain>.up.railway.app/api/health`.
