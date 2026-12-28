# CSE343 Web Development — Lab 8: Servers, Node.js & Express.js

**Name:** Philopatir Sherif William  
**ID:** 24P0083

## Contents
- `server.js` — Express.js REST API implementing all Mini-Twitter endpoints using in-memory JavaScript arrays
- `public/index.html` — Built-in Postman-style API Explorer served at `http://localhost:3000/`
- `fs_example.js` & `example.txt` — Node.js async file system (`fs/promises`) example
- `test-api.js` — Automated script verifying all 7 CRUD endpoints and status codes

## Endpoints
- `GET /posts`
- `GET /posts/:id`
- `POST /posts`
- `PUT /posts/:id`
- `DELETE /posts/:id`
- `GET /posts/:id/comments`
- `POST /posts/:id/comments`

## Running Locally
```bash
npm install
npm start
```
Open `http://localhost:3000` in your browser to use the interactive API Explorer.

## Testing Endpoints & FS Example
```bash
node fs_example.js
npm test
```
