## ============================================================
## fastapi-app/main.py — Unit 4: Docker + FastAPI
## L37-L39: Deployment, Containerization and Docker Hands-on
## Course: CSFS3008P Backend Development
## ============================================================

from fastapi import FastAPI

app = FastAPI(title="Student API - FastAPI", version="1.0.0")

students = [
    {"id": 1, "name": "Aarav", "course": "Backend Development"},
    {"id": 2, "name": "Diya",  "course": "Backend Development"},
    {"id": 3, "name": "Rohan", "course": "Data Structures"},
]

@app.get("/")
def root():
    return {
        "application": "Student API",
        "framework":   "FastAPI",
        "status":      "running",
        "unit":        "Unit 4 — L37-L39: Docker Containerization"
    }

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.get("/students")
def list_students():
    return students
