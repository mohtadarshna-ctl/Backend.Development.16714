# Unit 4 — Deployment & DevOps (Docker)

## Course
CSFS3008P — Backend Development | Unit 4: Deployment and DevOps

## Topics Covered
| Lecture | Topic |
|---------|-------|
| L37 | Deployment Environments (Local, Staging, Production, Cloud) |
| L38 | Containerization Basics (Dockerfile → Image → Container) |
| L39 | Dockerfiles & Container Workflow |
| L40–L41 | Monitoring and Scaling |
| L42–L43 | CI/CD with GitHub Actions |

## Files
| File | Description |
|------|-------------|
| `fastapi-app/main.py` | FastAPI student API |
| `fastapi-app/requirements.txt` | Python dependencies |
| `fastapi-app/Dockerfile` | FastAPI container definition |
| `fastapi-app/.dockerignore` | Exclude files from build context |
| `express-app/server.js` | Express.js student API |
| `express-app/package.json` | Node.js dependencies |
| `express-app/Dockerfile` | Express container definition |
| `express-app/.dockerignore` | Exclude files from build context |

## How to Run

### Without Docker (local)
```bash
# FastAPI
cd fastapi-app
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000

# Express
cd express-app
npm install && npm start
```

### With Docker
```bash
# Build images
cd fastapi-app
docker build -t student-api-fastapi:1.0 .

cd ../express-app
docker build -t student-api-express:1.0 .

# Run containers
docker run -d --name student-fastapi -p 8000:8000 student-api-fastapi:1.0
docker run -d --name student-express -p 3000:3000 student-api-express:1.0

# Test
curl http://localhost:8000/health
curl http://localhost:3000/health
curl http://localhost:8000/students
curl http://localhost:3000/students

# Inspect
docker ps
docker logs student-fastapi
docker logs student-express

# Cleanup
docker stop student-fastapi student-express
docker rm student-fastapi student-express
```

## Dockerfile Concepts
| Instruction | Purpose |
|-------------|---------|
| `FROM` | Base image |
| `WORKDIR` | Set working directory inside container |
| `COPY` | Copy files into image |
| `RUN` | Execute command during build |
| `EXPOSE` | Document listening port (does NOT publish) |
| `CMD` | Default command when container starts |

## Key Concepts
- **Image vs Container:** Image = blueprint; Container = running instance of image
- **`0.0.0.0` binding:** App inside container must bind to all interfaces, not just `localhost`
- **`-p 8000:8000`:** Maps host port 8000 → container port 8000
- **`.dockerignore`:** Excludes `node_modules`, `.env`, secrets from image — keep images small and secure
- **Never hardcode secrets** in Dockerfile — use environment variables (`-e SECRET=...` or `--env-file`)

## Viva Questions
1. What is the difference between an image and a container?
2. Why do both apps bind to `0.0.0.0` inside Docker?
3. What does `-p 8000:8000` mean?
4. Why is `.dockerignore` useful?
5. How would you debug a container that exits immediately?
6. Why should secrets not be copied into a Docker image?
