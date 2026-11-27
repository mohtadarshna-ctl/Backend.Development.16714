# Unit 2 — Databases & API Design

## Course
CSFS3008P — Backend Development | Unit 2: Database Management

## Topics Covered
| Lecture | Topic |
|---------|-------|
| L13–L15 | Introduction to Databases, Schema Design, Data Modeling |
| L16 | CRUD Operations (SQL + Mongoose) |
| L18 | Designing RESTful APIs |
| L20 | Authentication Mechanisms (JWT, bcrypt) |

## Files
| File | Description |
|------|-------------|
| `crud-operations.sql` | L16 — Full CRUD in PostgreSQL (create, read, update, delete, pagination, aggregation) |
| `crud-mongoose.js` | L16 — Full CRUD with Mongoose ODM (MongoDB) |
| `auth-jwt-node.js` | L20 — JWT Authentication with Node.js + Express + bcryptjs |
| `auth-fastapi/main.py` | L20 — JWT Authentication with FastAPI + python-jose + passlib |

## How to Run

### SQL CRUD (PostgreSQL)
```bash
psql postgres -c "CREATE DATABASE student_management;"
psql -d student_management -f crud-operations.sql
```

### Mongoose CRUD (Node.js)
```bash
npm install mongoose
node crud-mongoose.js
```

### JWT Auth — Node.js
```bash
npm install express jsonwebtoken bcryptjs
node auth-jwt-node.js
# Server on http://localhost:3001
```

### JWT Auth — FastAPI
```bash
pip install fastapi uvicorn "python-jose[cryptography]" "passlib[bcrypt]" python-multipart
uvicorn auth-fastapi.main:app --reload --port 5001
# Swagger UI: http://localhost:5001/docs
```

## JWT Flow
```
1. POST /register → store user (bcrypt-hashed password)
2. POST /login    → verify password → return JWT token
3. GET  /profile  → send "Authorization: Bearer <token>" header
4. Server verifies JWT signature → grants or denies access
```

## Key Concepts
| Concept | Detail |
|---------|--------|
| bcrypt | Password hashing — never store plaintext |
| JWT | 3-part token: Header.Payload.Signature |
| `exp` claim | Token expiry (30 min recommended) |
| httpOnly cookie | Safer than localStorage (prevents XSS) |
| Rate limiting | Prevent brute-force on /login |
