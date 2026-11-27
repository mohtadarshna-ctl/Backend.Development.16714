// ============================================================
// express-app/server.js — Unit 4: Docker + Express.js
// L37-L39: Deployment, Containerization and Docker Hands-on
// Course: CSFS3008P Backend Development
// ============================================================

const express = require("express");
const app     = express();
const port    = process.env.PORT || 3000;

const students = [
  { id: 1, name: "Aarav", course: "Backend Development" },
  { id: 2, name: "Diya",  course: "Backend Development" },
  { id: 3, name: "Rohan", course: "Data Structures" },
];

app.get("/", (req, res) => {
  res.json({
    application: "Student API",
    framework:   "Express.js",
    status:      "running",
    unit:        "Unit 4 — L37-L39: Docker Containerization"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

app.get("/students", (req, res) => {
  res.json(students);
});

// Bind to 0.0.0.0 so Docker can route external traffic in
app.listen(port, "0.0.0.0", () => {
  console.log(`Express API listening on port ${port}`);
});
