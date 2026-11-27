// server.js — Exp 13A: MongoDB, Mongoose & Express
// User Registration & Login System

const express  = require("express");
const mongoose = require("mongoose");
const app      = express();
const PORT     = 3000;

// ===== Middleware =====
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== MongoDB Connection =====
// Use MongoDB Atlas URI or local: mongodb://localhost:27017/userdb
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/userdb";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB:", MONGO_URI))
  .catch(err => {
    console.error("❌ MongoDB connection error:", err.message);
    console.log("ℹ️  Make sure MongoDB is running (mongod) or set MONGO_URI env var for Atlas");
  });

// ===== Mongoose Schema & Model =====
const userSchema = new mongoose.Schema({
  username:  { type: String, required: true, unique: true, trim: true },
  email:     { type: String, required: true, unique: true, lowercase: true },
  password:  { type: String, required: true },        // ⚠️ Use bcrypt in production!
  createdAt: { type: Date,   default: Date.now }
});

const User = mongoose.model("User", userSchema);

// ===== HTML Helper =====
function page(title, body) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${title} — Exp 13A</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:'Segoe UI',Arial,sans-serif;background:#f4f6f7;color:#2c3e50;min-height:100vh}
    header{background:#2c3e50;color:white;padding:20px 32px}
    nav a{color:#ecf0f1;margin-right:14px;text-decoration:none}
    nav a:hover{text-decoration:underline}
    main{max-width:720px;margin:32px auto;padding:0 20px}
    .card{background:white;border-radius:10px;padding:24px;box-shadow:0 2px 8px rgba(0,0,0,.1);margin-bottom:20px}
    h2{color:#2980b9;border-bottom:2px solid #3498db;padding-bottom:8px;margin-bottom:16px}
    label{display:block;margin-bottom:4px;font-size:.9rem;font-weight:600}
    input{width:100%;padding:10px 12px;border:2px solid #bdc3c7;border-radius:6px;font-size:.95rem;margin-bottom:12px}
    input:focus{outline:none;border-color:#3498db}
    button{padding:10px 24px;background:#2c3e50;color:white;border:none;border-radius:6px;cursor:pointer;font-size:1rem;transition:background .2s}
    button:hover{background:#3498db}
    .success{background:#d5f5e3;border-left:4px solid #27ae60;padding:12px;border-radius:6px;margin-bottom:14px}
    .error  {background:#fdedec;border-left:4px solid #e74c3c;padding:12px;border-radius:6px;margin-bottom:14px}
    table{width:100%;border-collapse:collapse}
    th,td{padding:10px 14px;text-align:left;border-bottom:1px solid #ecf0f1;font-size:.9rem}
    th{background:#2c3e50;color:white}
    tr:hover{background:#ebf5fb}
    footer{background:#2c3e50;color:white;text-align:center;padding:16px;margin-top:32px}
  </style>
</head>
<body>
  <header>
    <h1>🗄️ Exp 13A — MongoDB + Mongoose + Express</h1>
    <nav><a href="/">Home</a><a href="/users">All Users</a></nav>
  </header>
  <main>${body}</main>
  <footer>&copy; 2024 Backend Development Lab | Exp 13A | CSFS3008P</footer>
</body></html>`;
}

// ===== Routes =====

// GET / — Home with Sign Up + Login forms
app.get("/", (req, res) => {
  const body = `
    <div class="card">
      <h2>Sign Up</h2>
      <form action="/signup" method="POST">
        <label>Username</label><input name="username" placeholder="e.g. aarav_sharma" required />
        <label>Email</label>   <input type="email" name="email" placeholder="aarav@example.com" required />
        <label>Password</label><input type="password" name="password" placeholder="••••••••" required />
        <button type="submit">Create Account</button>
      </form>
    </div>
    <div class="card">
      <h2>Login</h2>
      <form action="/login" method="POST">
        <label>Username</label><input name="username" placeholder="Your username" required />
        <label>Password</label><input type="password" name="password" placeholder="••••••••" required />
        <button type="submit">Login</button>
      </form>
    </div>
    <div class="card">
      <h2>Users</h2>
      <a href="/users" style="color:#3498db">📋 View All Registered Users →</a>
    </div>`;
  res.send(page("Home", body));
});

// POST /signup
app.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    // ⚠️ In production, hash password: const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password });
    await user.save();
    const body = `<div class="card"><div class="success">✅ Account created for <strong>${username}</strong>!</div>
      <p><a href="/">← Back to Home</a> | <a href="/users">View All Users</a></p></div>`;
    res.send(page("Registered", body));
  } catch (err) {
    const msg = err.code === 11000
      ? "Username or email already exists (duplicate key)"
      : err.message;
    const body = `<div class="card"><div class="error">❌ ${msg}</div><a href="/">← Try again</a></div>`;
    res.status(400).send(page("Error", body));
  }
});

// POST /login
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || user.password !== password) {
      // ⚠️ In production use: await bcrypt.compare(password, user.password)
      const body = `<div class="card"><div class="error">❌ Invalid username or password.</div><a href="/">← Try again</a></div>`;
      return res.status(401).send(page("Login Failed", body));
    }
    const body = `<div class="card"><div class="success">✅ Welcome back, <strong>${username}</strong>!<br/>
      <small>Email: ${user.email} | Member since: ${user.createdAt.toDateString()}</small></div>
      <p><a href="/">← Back to Home</a></p></div>`;
    res.send(page("Login Success", body));
  } catch (err) {
    res.status(500).send(page("Error", `<div class="card"><div class="error">❌ ${err.message}</div></div>`));
  }
});

// GET /users — List all users
app.get("/users", async (req, res) => {
  try {
    const users = await User.find({}, { password: 0 }).sort({ createdAt: -1 });
    const rows = users.map(u => `
      <tr>
        <td>${u.username}</td>
        <td>${u.email}</td>
        <td>${u.createdAt.toDateString()}</td>
      </tr>`).join("");
    const body = `<div class="card">
      <h2>Registered Users (${users.length})</h2>
      ${users.length ? `<table><thead><tr><th>Username</th><th>Email</th><th>Joined</th></tr></thead><tbody>${rows}</tbody></table>`
                     : "<p>No users registered yet.</p>"}
      <br/><a href="/">← Back</a></div>`;
    res.send(page("All Users", body));
  } catch (err) {
    res.status(500).send(page("Error", `<div class="card"><div class="error">${err.message}</div></div>`));
  }
});

// GET /api/users — JSON API
app.get("/api/users", async (req, res) => {
  const users = await User.find({}, { password: 0 });
  res.json(users);
});

// Start
app.listen(PORT, () => {
  console.log(`\n🚀 Exp 13A server: http://localhost:${PORT}`);
  console.log("⚠️  Requires MongoDB running (mongod) or set MONGO_URI env var");
});
