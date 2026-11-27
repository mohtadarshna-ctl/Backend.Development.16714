# 📚 Backend Development — Theory (CSFS3008P)

**Repository:** [Backend.Development.16714](https://github.com/mohtadarshna-ctl/Backend.Development.16714)  
**Source:** [https://upessocs.github.io/#d=/Lectures/Backend%20Development/Theory/](https://upessocs.github.io/#d=/Lectures/Backend%20Development/Theory/)

This folder contains all theory assignments and unit-wise code implementations for the Backend Development course.

---

## 📁 Folder Structure

```
theory/
├── assignment1/                  # Notes App — LocalStorage & SessionStorage
├── assignment2/                  # PostgreSQL JSONB vs MongoDB
├── unit1-backend-fundamentals/   # HTTP, Fetch API, FastAPI REST
├── unit2-databases/              # SQL CRUD, Mongoose, JWT Auth
├── unit3-frameworks/             # Express.js, Django
├── unit4-devops/                 # Docker, Dockerfile (FastAPI + Express)
├── unit5-advanced/               # Socket.io, WebSockets, Microservices
└── README.md                     # This file — routing index
```

---

## 📝 Assignments

| # | Folder | Topic | Description |
|---|--------|-------|-------------|
| 1 | [assignment1/](assignment1/) | Notes App — LocalStorage | Build a Notes App using `localStorage`, `sessionStorage`, and JSON serialization |
| 2 | [assignment2/](assignment2/) | PostgreSQL JSONB | JSONB queries in PostgreSQL and their MongoDB equivalents |

### Assignment 1 — Notes App
> [`assignment1/`](assignment1/) · [README](assignment1/README.md)

- **Files:** [`notes-app/index.html`](assignment1/notes-app/index.html), [`notes-app/app.js`](assignment1/notes-app/app.js)
- Build a browser-based notes app using `localStorage` for persistence
- Topics: `localStorage.setItem()`, `JSON.stringify()`, `sessionStorage`, event listeners

### Assignment 2 — PostgreSQL JSONB
> [`assignment2/`](assignment2/) · [README](assignment2/README.md)

- **Files:** [`queries.sql`](assignment2/queries.sql), [`mongodb-equivalent.js`](assignment2/mongodb-equivalent.js)
- PostgreSQL JSONB operators (`->`, `->>`, `@>`) with MongoDB equivalents
- Topics: schemaless data in SQL, JSONB indexing, GIN indexes

---

## 🖥️ Units (Code Files)

| Unit | Folder | Topics | Key Files |
|------|--------|--------|-----------|
| Unit 1 | [unit1-backend-fundamentals/](unit1-backend-fundamentals/) | HTTP, Fetch, FastAPI | [`http-fetch-demo.js`](unit1-backend-fundamentals/http-fetch-demo.js), [`fastapi-rest/main.py`](unit1-backend-fundamentals/fastapi-rest/main.py) |
| Unit 2 | [unit2-databases/](unit2-databases/) | SQL CRUD, Mongoose, JWT | [`crud-operations.sql`](unit2-databases/crud-operations.sql), [`crud-mongoose.js`](unit2-databases/crud-mongoose.js), [`auth-jwt-node.js`](unit2-databases/auth-jwt-node.js), [`auth-fastapi/main.py`](unit2-databases/auth-fastapi/main.py) |
| Unit 3 | [unit3-frameworks/](unit3-frameworks/) | Express.js, Django | [`express-api/app.js`](unit3-frameworks/express-api/app.js), [`django-setup/views.py`](unit3-frameworks/django-setup/views.py) |
| Unit 4 | [unit4-devops/](unit4-devops/) | Docker, Dockerfile | [`fastapi-app/Dockerfile`](unit4-devops/fastapi-app/Dockerfile), [`express-app/Dockerfile`](unit4-devops/express-app/Dockerfile) |
| Unit 5 | [unit5-advanced/](unit5-advanced/) | Socket.io, WebSockets, Microservices | [`server.js`](unit5-advanced/server.js), [`public/client.html`](unit5-advanced/public/client.html) |

---

### Unit 1 — Backend Fundamentals
> [`unit1-backend-fundamentals/`](unit1-backend-fundamentals/) · [README](unit1-backend-fundamentals/README.md)

| File | Description |
|------|-------------|
| [`http-fetch-demo.js`](unit1-backend-fundamentals/http-fetch-demo.js) | HTTP methods, Fetch API, async/await patterns |
| [`fastapi-rest/main.py`](unit1-backend-fundamentals/fastapi-rest/main.py) | FastAPI REST API with GET, POST, PUT, DELETE |
| [`fastapi-rest/requirements.txt`](unit1-backend-fundamentals/fastapi-rest/requirements.txt) | Python dependencies |

---

### Unit 2 — Databases
> [`unit2-databases/`](unit2-databases/) · [README](unit2-databases/README.md)

| File | Description |
|------|-------------|
| [`crud-operations.sql`](unit2-databases/crud-operations.sql) | SQL CREATE, INSERT, SELECT, UPDATE, DELETE |
| [`crud-mongoose.js`](unit2-databases/crud-mongoose.js) | MongoDB CRUD using Mongoose ODM |
| [`auth-jwt-node.js`](unit2-databases/auth-jwt-node.js) | JWT authentication with Express + bcrypt |
| [`auth-fastapi/main.py`](unit2-databases/auth-fastapi/main.py) | JWT authentication in FastAPI |

---

### Unit 3 — Frameworks
> [`unit3-frameworks/`](unit3-frameworks/) · [README](unit3-frameworks/README.md)

| File | Description |
|------|-------------|
| [`express-api/app.js`](unit3-frameworks/express-api/app.js) | Full REST API with Express.js + middleware |
| [`express-api/package.json`](unit3-frameworks/express-api/package.json) | Node.js project manifest |
| [`django-setup/views.py`](unit3-frameworks/django-setup/views.py) | Django views with class-based and function-based patterns |

---

### Unit 4 — DevOps & Docker
> [`unit4-devops/`](unit4-devops/) · [README](unit4-devops/README.md)

| File | Description |
|------|-------------|
| [`fastapi-app/Dockerfile`](unit4-devops/fastapi-app/Dockerfile) | Dockerfile for containerising a FastAPI app |
| [`fastapi-app/main.py`](unit4-devops/fastapi-app/main.py) | FastAPI app to containerise |
| [`fastapi-app/requirements.txt`](unit4-devops/fastapi-app/requirements.txt) | Python dependencies |
| [`express-app/Dockerfile`](unit4-devops/express-app/Dockerfile) | Dockerfile for containerising an Express.js app |
| [`express-app/server.js`](unit4-devops/express-app/server.js) | Express server to containerise |
| [`express-app/package.json`](unit4-devops/express-app/package.json) | Node.js project manifest |

---

### Unit 5 — Advanced: Real-Time & Microservices
> [`unit5-advanced/`](unit5-advanced/) · [README](unit5-advanced/README.md)

| File | Description |
|------|-------------|
| [`server.js`](unit5-advanced/server.js) | Socket.io server — echo, rooms, disconnect handling |
| [`public/client.html`](unit5-advanced/public/client.html) | Browser Socket.io client |
| [`package.json`](unit5-advanced/package.json) | Node.js dependencies |

---

## 🔗 Quick Links

| Resource | Link |
|----------|------|
| 🏠 Root README | [../README.md](../README.md) |
| 🧪 Lab Folder | [../lab/README.md](../lab/README.md) |
| 📖 Course Source | [upessocs.github.io — Theory](https://upessocs.github.io/#d=/Lectures/Backend%20Development/Theory/) |
| 🐙 GitHub Repo | [Backend.Development.16714](https://github.com/mohtadarshna-ctl/Backend.Development.16714) |
