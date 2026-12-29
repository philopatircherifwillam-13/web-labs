# Docker Guide — Lab 10

## Build & Run Backend Container
```bash
docker build -t course-api .
docker run -d -p 5000:5000 --env-file .env --name course-api course-api
```

## Run Backend + MongoDB with Docker Compose
```bash
docker compose up --build
```

Stop and remove containers:
```bash
docker compose down
```

## Useful Commands
- `docker ps` — list running containers
- `docker logs -f course-api-backend` — stream logs
- `docker exec -it course-api-backend sh` — shell inside container
