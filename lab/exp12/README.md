# Experiment 12 – Node.js, NPM, Express, Nodemon & EJS

## Course Outcome
CO3 – Build server-side applications using Node.js

## Objective
Learn server-side JavaScript with Node.js, build RESTful APIs with Express.js, handle route params, query params, and POST data, use EJS for server-side templating, and use Nodemon for auto-reload.

## Project Structure
```
exp12/
├── app.js              # Main Express server
├── package.json        # NPM config + scripts
├── views/
│   ├── home.ejs        # Home page template
│   ├── users.ejs       # Student list template
│   ├── profile.ejs     # Student profile template
│   ├── timetable.ejs   # Timetable template (Lab Task 4)
│   └── register.ejs    # Registration form (Lab Task 5)
└── public/             # Static assets (CSS, JS, images)
```

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start server (production)
npm start

# 3. Start with auto-reload (development)
npm run dev
```

Then open: http://localhost:3000

## Routes
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Home page (EJS) |
| GET | `/text` | Plain text response |
| GET | `/html` | HTML response |
| GET | `/json` | JSON response |
| GET | `/calculate?a=10&b=5&op=add` | Calculator API |
| GET | `/students` | All students (JSON) |
| GET | `/students/:id` | Single student |
| POST | `/students/add` | Add student |
| GET | `/users` | Student list (EJS) |
| GET | `/profile/:id` | Student profile (EJS) |
| GET | `/timetable` | Course timetable (EJS) |
| GET | `/register` | Registration form |
| POST | `/register` | Process registration |

## Lab Tasks
| Task | Description |
|------|-------------|
| 1 | Basic server returning name, roll, branch in text/HTML/JSON |
| 2 | Calculator API: `?a=10&b=5&op=multiply` |
| 3 | Student management: GET all, GET by ID, POST add |
| 4 | EJS timetable template |
| 5 | EJS registration form + POST handler |

## Source
[Exp 12 – Node.js, Express & EJS](https://upessocs.github.io/Lectures/Backend%20Development/Lab/Exp%2012%20A%20Nodejs%20npm%20express%20nodemon%20and%20ejs.md)
