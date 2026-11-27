# Unit 5 — Advanced Backend: Real-Time & Microservices

**Course Source:** [L49 — Socket.io & Microservices](https://upessocs.github.io/#d=/Lectures/Backend%20Development/Theory)

This unit covers real-time communication using **Socket.io** / WebSockets and an introduction to **Microservices architecture** — including service decomposition, inter-service communication, and scalability patterns.

---

## 📂 Folder Structure

```
unit5-advanced/
├── server.js              # Socket.io server (echo + rooms)
├── package.json           # Node.js dependencies
└── public/
    └── client.html        # Browser-side Socket.io client
```

---

## 📄 Files

| File | Description |
|------|-------------|
| [`server.js`](server.js) | Node.js + Express + Socket.io server with echo, rooms, and disconnect handling |
| [`public/client.html`](public/client.html) | Browser client that connects to the Socket.io server |
| [`package.json`](package.json) | Project manifest — lists `express` and `socket.io` dependencies |

---

## 🚀 How to Run

### Prerequisites
- Node.js ≥ 14 and npm installed

### Steps
```bash
# Install dependencies
npm install

# Start the server
node server.js
```

Then open your browser at: **[http://localhost:3000/client.html](http://localhost:3000/client.html)**

---

## 🧪 Tasks Covered

| # | Task | Description |
|---|------|-------------|
| 1 | **Echo server** | Server receives a message and echoes it back to the same client |
| 2 | **Rooms / Attendance** | Clients join named rooms; server broadcasts only within that room |
| 3 | **Redis adapter (optional)** | Scale Socket.io across multiple Node.js processes using `socket.io-redis` |

---

## 🏗️ Microservices Summary

| Concept | Description |
|---------|-------------|
| **Service decomposition** | Split monolith into small, independently deployable services (e.g., Auth, User, Order) |
| **Inter-service communication** | REST HTTP calls or message queues (RabbitMQ, Kafka) |
| **API Gateway** | Single entry point that routes requests to individual services |
| **Service discovery** | Each service registers itself; clients look up addresses dynamically |
| **Fault isolation** | Failure in one service does not cascade to others |

---

## 🔑 Key Concepts

- **WebSocket** — full-duplex TCP connection over a single persistent socket
- **Socket.io** — library that wraps WebSocket with rooms, namespaces, auto-reconnect, and fallbacks
- **`io.emit()`** — broadcast to ALL connected clients
- **`socket.emit()`** — send to ONE specific client
- **`socket.to(room).emit()`** — broadcast to everyone in a room except sender
- **`io.in(room).emit()`** — broadcast to everyone in a room including sender
- **Namespace** — logical partitioning of a Socket.io server (`/chat`, `/admin`)

---

## 📚 References

- [Socket.io Official Docs](https://socket.io/docs/)
- [MDN — WebSockets API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
- [Martin Fowler — Microservices](https://martinfowler.com/articles/microservices.html)
