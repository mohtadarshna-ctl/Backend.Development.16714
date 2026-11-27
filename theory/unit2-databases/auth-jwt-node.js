// ============================================================
// auth-jwt-node.js — Unit 2: JWT Authentication with Node.js + Express
// L20: Authentication Mechanisms
// Course: CSFS3008P Backend Development
// Run: npm install express jsonwebtoken bcryptjs && node auth-jwt-node.js
// ============================================================

const express  = require("express");
const jwt      = require("jsonwebtoken");
const bcrypt   = require("bcryptjs");

const app    = express();
const PORT   = 3001;
const SECRET = process.env.JWT_SECRET || "csfs3008p-secret-key-change-in-production";

app.use(express.json());

// ===== In-memory user store =====
// In production: use a database (MongoDB/PostgreSQL)
const users = [];

// ===== MIDDLEWARE: Authenticate JWT =====

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token      = authHeader && authHeader.split(" ")[1];  // "Bearer <token>"

  if (!token) {
    return res.status(401).json({ error: "No token provided — Authorization header required" });
  }

  jwt.verify(token, SECRET, (err, payload) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token" });
    }
    req.user = payload;   // { id, email, iat, exp }
    next();
  });
}

// Optional: role-based middleware
function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }
  next();
}

// ===== PUBLIC ROUTES =====

// POST /register
app.post("/register", async (req, res) => {
  try {
    const { email, password, name, role = "user" } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ error: "name, email, and password are required" });
    }
    if (users.find(u => u.email === email)) {
      return res.status(409).json({ error: "Email already registered" });
    }
    // Hash password with bcrypt (salt rounds = 10)
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = { id: users.length + 1, name, email, password: hashedPassword, role };
    users.push(user);
    res.status(201).json({ message: "User registered", id: user.id, email, name, role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);

    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Compare plaintext password against bcrypt hash
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Sign JWT — payload: { id, email, role }
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      SECRET,
      { expiresIn: "30m" }   // token expires in 30 minutes
    );

    res.json({
      message:      "Login successful",
      access_token: token,
      token_type:   "Bearer",
      expires_in:   "30 minutes",
      user:         { id: user.id, name: user.name, email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== PROTECTED ROUTES =====

// GET /profile — requires valid JWT
app.get("/profile", authenticateToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  const { password, ...safeUser } = user;   // exclude password from response
  res.json({ message: `Hello, ${user.name}!`, user: safeUser });
});

// GET /admin — requires JWT + admin role
app.get("/admin", authenticateToken, requireAdmin, (req, res) => {
  res.json({
    message: "Admin dashboard",
    users:   users.map(({ password, ...u }) => u)   // exclude passwords
  });
});

// DELETE /users/:id — requires JWT
app.delete("/users/:id", authenticateToken, (req, res) => {
  const id  = parseInt(req.params.id);
  const idx = users.findIndex(u => u.id === id);
  // Allow admin OR the user themselves
  if (req.user.role !== "admin" && req.user.id !== id) {
    return res.status(403).json({ error: "You can only delete your own account" });
  }
  if (idx === -1) return res.status(404).json({ error: "User not found" });
  users.splice(idx, 1);
  res.status(204).send();
});

// GET /token-info — decode and show token info (dev utility)
app.get("/token-info", authenticateToken, (req, res) => {
  res.json({
    payload:    req.user,
    issued_at:  new Date(req.user.iat * 1000).toISOString(),
    expires_at: new Date(req.user.exp * 1000).toISOString(),
    time_left:  `${Math.round((req.user.exp - Date.now()/1000) / 60)} minutes`
  });
});

// ===== START =====
app.listen(PORT, () => {
  console.log(`\n🔐 JWT Auth server: http://localhost:${PORT}`);
  console.log("\nTest with curl:");
  console.log(`  1. Register: curl -X POST http://localhost:${PORT}/register \\`);
  console.log(`       -H "Content-Type: application/json" \\`);
  console.log(`       -d '{"name":"Darshna","email":"darshna@upes.ac.in","password":"pass123"}'`);
  console.log(`  2. Login:    curl -X POST http://localhost:${PORT}/login \\`);
  console.log(`       -H "Content-Type: application/json" \\`);
  console.log(`       -d '{"email":"darshna@upes.ac.in","password":"pass123"}'`);
  console.log(`  3. Profile:  curl http://localhost:${PORT}/profile \\`);
  console.log(`       -H "Authorization: Bearer <token>"`);
});

/*
  ============================================================
  JWT STRUCTURE (3 parts separated by dots):
  Header.Payload.Signature

  Header:  { "alg": "HS256", "typ": "JWT" }
  Payload: { "id": 1, "email": "...", "role": "user", "iat": ..., "exp": ... }
  Signature: HMACSHA256(base64url(header)+"."+base64url(payload), SECRET_KEY)

  SECURITY BEST PRACTICES:
  - Always use HTTPS in production
  - Short token expiry (15–30 min) + refresh tokens
  - Store tokens in httpOnly cookies (not localStorage) to prevent XSS
  - Hash passwords with bcrypt (cost factor ≥ 10)
  - Rate-limit /login to prevent brute-force attacks
  - Rotate SECRET_KEY periodically
  ============================================================
*/
