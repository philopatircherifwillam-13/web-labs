# CSE343 Web Development — Lab 9: Course Management API (Express, Routers & MongoDB)

**Name:** Philopatir Sherif William  
**ID:** 24P0083

## Project Structure
```text
course-api/
├── server.js
├── models/
│   └── Course.js
├── routes/
│   └── courseRouter.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── test-api.js
├── .env.example
└── package.json
```

## Mongoose Schema (`Courses`)
- `title` (String, required)
- `description` (String, required)
- `instructor` (String, required)
- `price` (Number, required, min 0)
- `category` (String, required — e.g., Web Development, Design, Marketing)
- `enrolledStudents` (Number, default `0`)

## API Endpoints (`/api/courses`)
- `GET /api/courses` (supports `?category=`)
- `GET /api/courses/:id`
- `POST /api/courses`
- `PUT /api/courses/:id`
- `PATCH /api/courses/:id/enroll`
- `DELETE /api/courses/:id`

## Running Locally
```bash
cd course-api
npm install
```

With local MongoDB or Atlas URI (set in `.env` from `.env.example`):
```bash
npm start
```

Or run with the bundled in-memory MongoDB instance + sample courses:
```powershell
$env:USE_MEMORY_DB="true"; $env:SEED_SAMPLE_DATA="true"; npm start
```

Run automated CRUD tests:
```bash
npm test
```
