# Unit 3 — Frameworks & Performance Optimization

## Course
CSFS3008P — Backend Development | Unit 3: Frameworks and Performance Optimization

## Topics Covered
| Lecture | Topic |
|---------|-------|
| L25 | Introduction to Express.js |
| L26 | Django Framework (MVT Pattern) |
| L27 | Django Middleware and Routing |
| L28 | Integrating Third-Party APIs |
| L29–L31 | Testing, Security, Caching |

## Files
| File | Description |
|------|-------------|
| `express-api/app.js` | L25 — Full Express.js API (CRUD, middleware, error handling) |
| `express-api/package.json` | NPM configuration |
| `django-setup/views.py` | L26 — Django views (in-memory + ORM-based student CRUD) |

## Express.js vs Django

| Feature | Express.js | Django |
|---------|-----------|--------|
| Language | JavaScript (Node.js) | Python |
| Philosophy | Minimal, unopinionated | "Batteries included" |
| ORM | Mongoose / Sequelize | Built-in Django ORM |
| Admin panel | Manual | Built-in (`/admin`) |
| Auth | Manual / Passport.js | Built-in auth system |
| Learning curve | Easy start | More structure upfront |

## How to Run

### Express.js
```bash
cd express-api
npm install
npm start          # production
npm run dev        # with nodemon (auto-reload)

# Then test:
curl http://localhost:3000/
curl http://localhost:3000/students
curl http://localhost:3000/students?branch=CSE
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Priya","branch":"CSE","semester":4}'
```

### Django
```bash
# Full Django setup (from scratch):
python -m venv venv && source venv/bin/activate
pip install django
django-admin startproject student_system
cd student_system
python manage.py startapp students
# Copy views.py to students/views.py
# Add URL patterns to urls.py
python manage.py runserver
```

## Django MVT Pattern
```
Request → urls.py → View (views.py) → Model (models.py) → DB
                                     ↓
                              Template (HTML) → Response
```

## manage.py Commands
| Command | Purpose |
|---------|---------|
| `runserver` | Start dev server |
| `startapp <name>` | Create new app |
| `makemigrations` | Generate migration files |
| `migrate` | Apply migrations to DB |
| `createsuperuser` | Create admin user |
| `shell` | Interactive Django shell |
| `collectstatic` | Gather static files |
