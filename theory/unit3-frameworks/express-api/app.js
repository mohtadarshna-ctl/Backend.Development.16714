// ============================================================
// express-api/app.js — Unit 3: Express.js Framework
// L25: Introduction to Express.js
// Course: CSFS3008P Backend Development
// Run: npm install express && node app.js
// ============================================================

const express = require("express");
const app     = express();
const PORT    = 3000;

// ===== Middleware =====
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Custom logger middleware
app.use((req, res, next) => {
  const ts = new Date().toISOString();
  console.log(`[${ts}] ${req.method} ${req.url}`);
  next();
});

// ===== In-memory data store =====
let students = [
  { id: 1, name: "Aarav",  branch: "CSE", semester: 5 },
  { id: 2, name: "Diya",   branch: "ECE", semester: 3 },
  { id: 3, name: "Rohan",  branch: "IT",  semester: 7 },
];
let nextId = 4;

// ===== Routes =====

// Root — PBL Activity: basic "API is running" response
app.get("/", (req, res) => {
  res.json({
    message: "API is running ✅",
    version: "1.0.0",
    course:  "CSFS3008P — Backend Development",
    unit:    "Unit 3 — L25: Express.js"
  });
});

// GET all students (with optional branch filter + sorting)
app.get("/students", (req, res) => {
  let result = [...students];
  if (req.query.branch) {
    result = result.filter(s => s.branch.toUpperCase() === req.query.branch.toUpperCase());
  }
  if (req.query.sort === "name") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }
  res.json({ count: result.length, students: result });
});

// GET single student by id (route params)
app.get("/students/:id", (req, res) => {
  const id      = parseInt(req.params.id);
  const student = students.find(s => s.id === id);
  if (!student) {
    return res.status(404).json({ error: `Student with id=${id} not found` });
  }
  res.json(student);
});

// GET by query params — search by name
app.get("/search", (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: "Provide ?q=name to search" });
  const results = students.filter(s => s.name.toLowerCase().includes(q.toLowerCase()));
  res.json({ query: q, count: results.length, results });
});

// POST create student
app.post("/students", (req, res) => {
  const { name, branch, semester } = req.body;
  if (!name || !branch) {
    return res.status(400).json({ error: "name and branch are required" });
  }
  const student = { id: nextId++, name, branch, semester: Number(semester) || 1 };
  students.push(student);
  res.status(201).json({ message: "Student created", student });
});

// PUT update student (full replacement)
app.put("/students/:id", (req, res) => {
  const id  = parseInt(req.params.id);
  const idx = students.findIndex(s => s.id === id);
  if (idx === -1) return res.status(404).json({ error: "Student not found" });
  const { name, branch, semester } = req.body;
  students[idx] = { id, name, branch, semester: Number(semester) || 1 };
  res.json({ message: "Student updated", student: students[idx] });
});

// PATCH partial update
app.patch("/students/:id", (req, res) => {
  const id  = parseInt(req.params.id);
  const idx = students.findIndex(s => s.id === id);
  if (idx === -1) return res.status(404).json({ error: "Student not found" });
  students[idx] = { ...students[idx], ...req.body };
  res.json({ message: "Student patched", student: students[idx] });
});

// DELETE student
app.delete("/students/:id", (req, res) => {
  const id  = parseInt(req.params.id);
  const idx = students.findIndex(s => s.id === id);
  if (idx === -1) return res.status(404).json({ error: "Student not found" });
  students.splice(idx, 1);
  res.status(204).send();
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy", uptime: process.uptime().toFixed(2) + "s" });
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("💥 Error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

// ===== Start =====
app.listen(PORT, () => {
  console.log(`\n🚀 Express API: http://localhost:${PORT}`);
  console.log("Routes: GET / | GET /students | POST /students | GET /students/:id");
  console.log("        PUT /students/:id | PATCH /students/:id | DELETE /students/:id");
  console.log("        GET /search?q=name | GET /students?branch=CSE | GET /health");
});

module.exports = app;
