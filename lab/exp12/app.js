// app.js — Exp 12: Node.js + Express + EJS + Nodemon
const express = require("express");
const path    = require("path");
const app     = express();
const PORT    = 3000;

// ===== Middleware =====
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// ===== View Engine =====
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ============================================================
// PART A — Basic Routes & Response Methods (Steps 1–7)
// ============================================================

// Root
app.get("/", (req, res) => {
  res.render("home", {
    title: "Exp 12 — Node.js + Express + EJS",
    student: { name: "Darshna Mohta", rollNo: "16714", branch: "CSE" }
  });
});

// Text response
app.get("/text", (req, res) => {
  res.type("text/plain");
  res.send("Name: Darshna Mohta | Roll: 16714 | Branch: CSE");
});

// HTML response
app.get("/html", (req, res) => {
  res.send(`
    <html><body style="font-family:Arial;padding:24px;">
      <h1>🎓 Student Info</h1>
      <p><strong>Name:</strong> Darshna Mohta</p>
      <p><strong>Roll No:</strong> 16714</p>
      <p><strong>Branch:</strong> CSE</p>
      <a href="/">← Back</a>
    </body></html>`);
});

// JSON response
app.get("/json", (req, res) => {
  res.json({ name: "Darshna Mohta", rollNo: "16714", branch: "CSE" });
});

// Status codes demo
app.get("/status", (req, res) => {
  res.status(200).json({ status: 200, message: "OK — Server is running" });
});

app.get("/not-found", (req, res) => {
  res.status(404).json({ status: 404, message: "Resource not found" });
});

// ============================================================
// PART B — Route Params, Query Params & POST (Steps 8–10)
// ============================================================

// Lab Task 1: Calculator (query params)
app.get("/calculate", (req, res) => {
  const { a, b, op } = req.query;
  const numA = parseFloat(a), numB = parseFloat(b);
  if (isNaN(numA) || isNaN(numB)) {
    return res.status(400).json({ error: "Provide valid numbers: ?a=10&b=5&op=add" });
  }
  const ops = {
    add:      numA + numB,
    subtract: numA - numB,
    multiply: numA * numB,
    divide:   numB !== 0 ? numA / numB : "undefined (div by 0)",
    modulus:  numA % numB,
    power:    Math.pow(numA, numB)
  };
  if (!ops.hasOwnProperty(op)) {
    return res.status(400).json({ error: "op must be: add | subtract | multiply | divide | modulus | power" });
  }
  res.json({ a: numA, b: numB, operation: op, result: ops[op] });
});

// Route params
app.get("/user/:id", (req, res) => {
  res.json({ userId: req.params.id, message: `Fetched user ${req.params.id}` });
});

app.get("/product/:category/:id", (req, res) => {
  res.json({ ...req.params });
});

// Search query
app.get("/search", (req, res) => {
  const { q, page = 1, limit = 10 } = req.query;
  res.json({ query: q, page: Number(page), limit: Number(limit), results: [] });
});

// Lab Task 3: Student Management
const students = [
  { id: 1, name: "Aarav", course: "B.Tech CSE", semester: 5 },
  { id: 2, name: "Meera", course: "B.Tech IT",  semester: 3 },
  { id: 3, name: "Kabir", course: "B.Tech CSE", semester: 7 }
];

app.get("/students", (req, res) => res.json(students));

app.get("/students/:id", (req, res) => {
  const s = students.find(s => s.id === Number(req.params.id));
  s ? res.json(s) : res.status(404).json({ error: "Student not found" });
});

app.post("/students/add", (req, res) => {
  const { name, course, semester } = req.body;
  if (!name || !course) return res.status(400).json({ error: "name and course are required" });
  const newStudent = { id: students.length + 1, name, course, semester: Number(semester) || 1 };
  students.push(newStudent);
  res.status(201).json({ message: "Student added", student: newStudent });
});

// POST routes
app.post("/register", (req, res) => {
  const { name, email, course, semester } = req.body;
  res.render("profile", { student: { name, email, course, semester } });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "admin" && password === "password") {
    res.json({ success: true, message: `Welcome, ${username}!` });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

// ============================================================
// PART C — EJS Templates (Steps 11–13)
// ============================================================

app.get("/home", (req, res) => {
  res.render("home", {
    title: "Home Page",
    student: { name: "Darshna Mohta", rollNo: "16714", branch: "CSE" }
  });
});

app.get("/users", (req, res) => {
  res.render("users", { title: "Student List", students });
});

app.get("/profile/:id", (req, res) => {
  const s = students.find(s => s.id === Number(req.params.id));
  if (!s) return res.status(404).send("Student not found");
  res.render("profile", { student: s });
});

// Lab Task 4: Timetable
const timetable = [
  { day: "Monday",    time: "09:00–10:00", subject: "Backend Development", faculty: "Prof. Prateek" },
  { day: "Tuesday",   time: "10:00–11:00", subject: "Data Structures",     faculty: "Prof. Sharma" },
  { day: "Wednesday", time: "11:00–12:00", subject: "DBMS",                faculty: "Prof. Gupta" },
  { day: "Thursday",  time: "09:00–10:00", subject: "Computer Networks",   faculty: "Prof. Singh" },
  { day: "Friday",    time: "02:00–03:00", subject: "Backend Lab",         faculty: "Prof. Prateek" }
];

app.get("/timetable", (req, res) => {
  res.render("timetable", { title: "Course Timetable", timetable });
});

// Lab Task 5: Registration form
app.get("/register", (req, res) => {
  res.render("register", { title: "Register", result: null });
});

// 404 fallback
app.use((req, res) => {
  res.status(404).send("<h2>404 — Page Not Found</h2><a href='/'>← Home</a>");
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Server running at http://localhost:${PORT}`);
  console.log("Routes: / | /text | /html | /json | /calculate?a=10&b=5&op=add");
  console.log("        /students | /users | /timetable | /register");
});

module.exports = app;
