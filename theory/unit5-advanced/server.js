// ============================================================
// server.js — Unit 5: Real-Time Communication with Socket.io
// L49: WebSockets, Socket.io & Microservices Architecture
// Course: CSFS3008P Backend Development
// Run: npm install express socket.io && node server.js
// ============================================================

const http   = require("http");
const path   = require("path");
const { Server } = require("socket.io");
const express    = require("express");

const app        = express();
const httpServer = http.createServer(app);
const io         = new Server(httpServer, {
  cors: { origin: "*" }   // allow all origins in dev
});

const PORT = 3000;

// Serve static client files from public/
app.use(express.static(path.join(__dirname, "public")));

// REST endpoint alongside Socket.io
app.get("/health", (req, res) => {
  res.json({ status: "healthy", connections: io.engine.clientsCount });
});

// ============================================================
// TASK 1 — Minimal Echo Server
// Client emits "echo" → server emits "echo:reply" back to same socket
// ============================================================

io.on("connection", (socket) => {
  console.log(`✅ Client connected: ${socket.id}`);

  // Echo — reply only to the sender
  socket.on("echo", (msg) => {
    console.log(`  [echo] from ${socket.id}: ${msg}`);
    socket.emit("echo:reply", `Server got: "${msg}" from ${socket.id}`);
  });

  // ============================================================
  // TASK 2 — Rooms & Broadcast (Attendance Channel)
  // ============================================================

  // Join a room (class/channel)
  socket.on("join", (room) => {
    socket.join(room);
    console.log(`  [join] ${socket.id} joined room: ${room}`);
    // Notify others in the room (not the joiner)
    socket.to(room).emit("presence", `${socket.id} joined ${room}`);
    // Confirm to joiner
    socket.emit("joined", { room, message: `You joined room: ${room}` });
  });

  // Leave a room
  socket.on("leave", (room) => {
    socket.leave(room);
    socket.to(room).emit("presence", `${socket.id} left ${room}`);
    socket.emit("left", { room });
  });

  // Mark attendance — emit to everyone in the class room
  socket.on("attendance:mark", ({ classId, studentId, present }) => {
    const event = { classId, studentId, present, at: Date.now(), markedBy: socket.id };
    console.log(`  [attendance] class=${classId} student=${studentId} present=${present}`);

    // io.to(room) — sends to ALL in room including sender
    io.to(classId).emit("attendance:update", event);

    // socket.broadcast — sends to ALL connected clients EXCEPT sender
    socket.broadcast.emit("audit", { ...event, by: socket.id });
  });

  // Send a notification to a specific room
  socket.on("notify", ({ room, message }) => {
    io.to(room).emit("notification", { message, from: socket.id, at: Date.now() });
  });

  // Global chat message
  socket.on("chat:message", ({ room, text, sender }) => {
    const msg = { text, sender, at: new Date().toLocaleTimeString(), id: Date.now() };
    if (room) {
      io.to(room).emit("chat:message", msg);     // room-specific
    } else {
      io.emit("chat:message", msg);              // broadcast to all
    }
  });

  // Disconnect
  socket.on("disconnect", (reason) => {
    console.log(`❌ Client disconnected: ${socket.id} (${reason})`);
  });

  // Error
  socket.on("error", (err) => {
    console.error(`💥 Socket error from ${socket.id}:`, err.message);
  });
});

// ============================================================
// TASK 3 — Scale to multiple instances with Redis adapter
// (requires: npm install @socket.io/redis-adapter redis)
// ============================================================

/*
const { createAdapter } = require("@socket.io/redis-adapter");
const { createClient } = require("redis");

async function setupRedisAdapter() {
  const pub = createClient({ url: "redis://localhost:6379" });
  const sub = pub.duplicate();
  await Promise.all([pub.connect(), sub.connect()]);
  io.adapter(createAdapter(pub, sub));
  console.log("🔴 Redis adapter connected");
}

setupRedisAdapter().catch(console.error);
*/

// ============================================================
// SERVER START
// ============================================================

httpServer.listen(PORT, () => {
  console.log(`\n🚀 Socket.io server: http://localhost:${PORT}`);
  console.log("📄 Client UI: http://localhost:${PORT}/index.html");
  console.log("\nSocket.io events:");
  console.log("  emit  → echo, join, leave, attendance:mark, notify, chat:message");
  console.log("  on    → echo:reply, joined, left, presence, attendance:update, audit, notification, chat:message");
});

/*
  ============================================================
  WEBSOCKET vs HTTP:

  HTTP (Request-Response):
    Client → sends request → Server → sends response → connection closes

  WebSocket (Persistent Bidirectional):
    Client → HTTP Upgrade (GET + Upgrade: websocket)
    Server → 101 Switching Protocols
    Both sides can send frames at any time without polling

  Socket.io wraps WebSocket with:
    - Automatic reconnection
    - Room/namespace support
    - Event-based API (not raw frames)
    - Fallback transports (long-polling if WS blocked)

  MICROSERVICES DECOMPOSITION (SMS):
    Student Service   → owns student data
    Attendance Service → publishes "attendance.marked" event
    Notification Service → subscribes to events, sends push/email
    Result Service    → processes grades

  First service to extract: Notification Service
  Reason: stateless, no DB joins needed, natural async boundary
  ============================================================
*/
