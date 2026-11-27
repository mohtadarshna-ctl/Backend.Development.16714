// ============================================================
// http-fetch-demo.js — Unit 1: HTTP Requests & Fetch API
// L04: HTTP Requests, DevTools, Curl, Postman, Fetch
// Course: CSFS3008P Backend Development
// Run with Node.js: node http-fetch-demo.js
// ============================================================

// ===== PART 1: HTTP Concepts (documented) =====

/*
  ANATOMY OF AN HTTP REQUEST:
  ─────────────────────────────
  GET /students HTTP/1.1
  Host: localhost:3000
  User-Agent: Mozilla/5.0
  Accept: application/json
  Connection: keep-alive

  ANATOMY OF AN HTTP RESPONSE:
  ─────────────────────────────
  HTTP/1.1 200 OK
  Content-Type: application/json
  Content-Length: 156
  Date: Wed, 19 Aug 2026 10:30:00 GMT

  [{"id":1,"name":"Aarav","branch":"CSE"},...]

  HTTP METHODS:
  GET    → 200 OK            (Read, idempotent)
  POST   → 201 Created       (Create, NOT idempotent)
  PUT    → 200 OK            (Full update, idempotent)
  PATCH  → 200 OK            (Partial update)
  DELETE → 204 No Content    (Delete, idempotent)
*/

// ===== PART 2: Fetch API — GET =====

async function getAllStudents(baseUrl = "http://localhost:3000") {
  console.log("\n📡 GET /students");
  try {
    const response = await fetch(`${baseUrl}/students`);
    if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`);
    const students = await response.json();
    console.log(`✅ ${students.length} students loaded:`);
    students.forEach(s => console.log(`   [${s.id}] ${s.name} — ${s.branch}`));
    return students;
  } catch (err) {
    console.error("❌ GET /students failed:", err.message);
  }
}

// ===== PART 3: Fetch API — GET single with error handling =====

async function getStudentById(id, baseUrl = "http://localhost:3000") {
  console.log(`\n📡 GET /students/${id}`);
  try {
    const response = await fetch(`${baseUrl}/students/${id}`);
    if (!response.ok) {
      throw new Error(`Student not found — HTTP ${response.status}`);
    }
    const student = await response.json();
    console.log(`✅ Found: ${student.name} (${student.branch})`);
    return student;
  } catch (err) {
    console.error(`❌ GET /students/${id} failed:`, err.message);
  }
}

// ===== PART 4: Fetch API — POST (create) =====

async function createStudent(name, branch, baseUrl = "http://localhost:3000") {
  console.log(`\n📡 POST /students — Creating: ${name} (${branch})`);
  try {
    const response = await fetch(`${baseUrl}/students`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ name, branch })
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const newStudent = await response.json();
    console.log("✅ Created:", newStudent);
    return newStudent;
  } catch (err) {
    console.error("❌ POST /students failed:", err.message);
  }
}

// ===== PART 5: Fetch API — Filter by branch (query param) =====

async function getStudentsByBranch(branch, baseUrl = "http://localhost:3000") {
  console.log(`\n📡 GET /students?branch=${branch}`);
  try {
    const url      = new URL(`${baseUrl}/students`);
    url.searchParams.set("branch", branch);
    const response = await fetch(url.toString());
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const students = await response.json();
    console.log(`✅ ${students.length} ${branch} students:`, students.map(s => s.name));
    return students;
  } catch (err) {
    console.error(`❌ Filter by branch failed:`, err.message);
  }
}

// ===== PART 6: Fetch with Promise chain (alternative syntax) =====

function fetchWithPromises(baseUrl = "http://localhost:3000") {
  console.log("\n📡 Fetch with Promise chain (then/catch)");
  fetch(`${baseUrl}/students`)
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then(students => {
      console.log("✅ Promise chain result:", students.length, "students");
      // Client-side filter: CSE only
      const cse = students.filter(s => s.branch === "CSE");
      console.log("   CSE students:", cse.map(s => s.name));
    })
    .catch(error => console.error("❌ Promise chain error:", error.message));
}

// ===== PART 7: Response Headers demo =====

async function inspectHeaders(baseUrl = "http://localhost:3000") {
  console.log("\n🔍 Inspecting response headers:");
  try {
    const response = await fetch(`${baseUrl}/students`);
    console.log("   Content-Type:", response.headers.get("content-type"));
    console.log("   Status:", response.status, response.statusText);
    console.log("   OK:", response.ok);
    console.log("   URL:", response.url);
  } catch (err) {
    console.error("❌ Headers inspection failed:", err.message);
  }
}

/*
  ============================================================
  CURL EQUIVALENT COMMANDS (run in terminal):

  # GET all students
  curl http://localhost:3000/students

  # GET with verbose (shows headers)
  curl -v http://localhost:3000/students

  # GET single student
  curl http://localhost:3000/students/1

  # GET with response headers shown
  curl -i http://localhost:3000/students

  # POST create student
  curl -X POST http://localhost:3000/students \
    -H "Content-Type: application/json" \
    -d '{"name": "Priya", "branch": "CSE"}'

  # GET with query param
  curl "http://localhost:3000/students?branch=CSE"
  ============================================================
*/

// ===== MAIN: Run all demos if server is available =====
(async () => {
  console.log("=".repeat(60));
  console.log("Unit 1 — L04: HTTP Requests & Fetch API Demo");
  console.log("=".repeat(60));

  // These will work if Express server from Exp 12 is running
  const BASE = "http://localhost:3000";
  await getAllStudents(BASE);
  await getStudentById(1, BASE);
  await getStudentById(99, BASE);     // 404 test
  await getStudentsByBranch("CSE", BASE);

  console.log("\n✅ Fetch API demo complete.");
  console.log("💡 Start the Express server (lab/exp12) to see live API calls.");
})();
