# Unit 1 — Backend Fundamentals

## Course
CSFS3008P — Backend Development | Unit 1: Foundations of Backend Development

## Topics Covered
| Lecture | Topic |
|---------|-------|
| L01 | Overview of Backend Development |
| L04 | HTTP Requests, DevTools, Curl, Postman, Fetch API |
| L05 | RESTful APIs and FastAPI |
| L07 | LocalStorage, SessionStorage and JSON → [Assignment 1](../assignment1/) |

## Files
| File | Description |
|------|-------------|
| `http-fetch-demo.js` | L04 — HTTP concepts, Fetch API (GET, POST, filter, headers) |
| `fastapi-rest/main.py` | L05 — Full CRUD REST API with FastAPI (Students + Courses) |
| `fastapi-rest/requirements.txt` | Python dependencies |

## How to Run

### http-fetch-demo.js (Node.js)
```bash
# Start the Express server first (lab/exp12)
cd ../../lab/exp12 && npm install && npm start

# Then run the fetch demo
node http-fetch-demo.js
```

### FastAPI REST API
```bash
cd fastapi-rest
pip install -r requirements.txt
uvicorn main:app --reload --port 5000
```
Then open:
- Swagger UI: http://localhost:5000/docs
- ReDoc: http://localhost:5000/redoc

### curl Quick Test
```bash
curl http://localhost:5000/students
curl http://localhost:5000/students/1
curl -X POST http://localhost:5000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Priya","branch":"CSE"}'
curl "http://localhost:5000/students?branch=ECE"
curl -X DELETE http://localhost:5000/students/2
curl http://localhost:5000/courses?department=CSE
```

## Key Concepts
- **REST Constraints:** Stateless, Client-Server, Cacheable, Uniform Interface, Layered, Code-on-Demand
- **HTTP Idempotency:** GET, PUT, DELETE are idempotent; POST is not
- **Status Codes:** 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error
