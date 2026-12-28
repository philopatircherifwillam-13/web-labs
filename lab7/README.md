# CSE343 Web Development — Lab 7: REST API, Async/Await & Mini-Twitter

**Name:** Philopatir Sherif William  
**ID:** 24P0083

## Contents
- `mini-twitter.postman_collection.json` — Postman Collection v2.1 documenting all 7 REST endpoints
- `mock-server.js` — Zero-dependency Node.js mock REST server supporting CRUD on posts and comments
- `mini-twitter/` — React + Vite frontend implementing `async`/`await` `fetch()` calls in `src/api/api.js`

## REST Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/posts` | Read all posts |
| `GET` | `/posts/:id` | Read a single post |
| `POST` | `/posts` | Upload a new post |
| `PUT` | `/posts/:id` | Edit an existing post |
| `DELETE` | `/posts/:id` | Delete a post |
| `GET` | `/posts/:id/comments` | Read comments for a post |
| `POST` | `/posts/:id/comments` | Add a comment to a post |

## Running Locally
Terminal 1 (Mock REST server on port 4000):
```bash
node mock-server.js
```

Terminal 2 (React frontend):
```bash
cd mini-twitter
npm install
npm run dev
```
