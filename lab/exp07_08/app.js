// ============================================================
// app.js — Exp 07/08: ES6 To-Do List
// ES6 Features: class, arrow functions, destructuring,
// spread, template literals, async/await, event delegation
// ============================================================

// ===== ES6 Class =====
class Task {
  #id;
  constructor(title) {
    this.#id = Date.now() + Math.random();
    this.title = title;
    this.completed = false;
    this.createdAt = new Date().toLocaleString();
  }
  get id() { return this.#id; }
  toggle() { this.completed = !this.completed; }
  toJSON() {
    return { id: this.#id, title: this.title, completed: this.completed, createdAt: this.createdAt };
  }
}

// ===== App State (spread pattern) =====
let tasks = [];

// ===== DOM Selectors =====
const form       = document.getElementById("taskForm");
const input      = document.getElementById("taskInput");
const list       = document.getElementById("taskList");
const countEl    = document.getElementById("taskCount");
const clearBtn   = document.getElementById("clearBtn");

// ===== Render =====
function renderTasks(filterFn = () => true) {
  const filtered = tasks.filter(filterFn);
  list.innerHTML = "";
  if (!filtered.length) {
    list.innerHTML = `<li style="color:#7f8c8d;text-align:center;padding:16px;">No tasks yet. Add one above! 🎯</li>`;
  }
  filtered.forEach(task => {
    const li = document.createElement("li");
    li.dataset.id = task.id;
    li.className = `task-item${task.completed ? " done" : ""}`;
    // Template literal + destructuring
    const { title, completed, createdAt } = task;
    li.innerHTML = `
      <span class="task-title">${title}</span>
      <small class="task-date">${createdAt}</small>
      <div class="task-actions">
        <button class="btn-toggle" data-action="toggle" data-id="${task.id}">${completed ? "↩ Undo" : "✔ Done"}</button>
        <button class="btn-delete" data-action="delete" data-id="${task.id}">🗑</button>
      </div>`;
    list.appendChild(li);
  });
  countEl.textContent = `${tasks.filter(t => !t.completed).length} remaining`;
}

// ===== Event Delegation =====
list.addEventListener("click", e => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const { action, id } = btn.dataset;
  const idNum = Number(id);
  if (action === "toggle") {
    const task = tasks.find(t => t.id === idNum);
    if (task) task.toggle();
  } else if (action === "delete") {
    tasks = tasks.filter(t => t.id !== idNum);
  }
  renderTasks();
});

// ===== Form Submit =====
form.addEventListener("submit", e => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  tasks = [...tasks, new Task(title)];   // Spread operator
  input.value = "";
  renderTasks();
});

// ===== Clear All =====
clearBtn.addEventListener("click", () => {
  tasks = tasks.filter(t => !t.completed);
  renderTasks();
});

// ===== Filter Buttons =====
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    this.classList.add("active");
    const filter = this.dataset.filter;
    if (filter === "active")    renderTasks(t => !t.completed);
    else if (filter === "done") renderTasks(t => t.completed);
    else                        renderTasks();
  });
});

// ===== Async/Await Demo — Simulated API =====
async function fetchSampleTasks() {
  try {
    // Simulated delay
    await new Promise(resolve => setTimeout(resolve, 300));
    const sampleTasks = [
      "Learn ES6 Classes",
      "Master DOM Manipulation",
      "Practice Event Delegation",
      "Build Responsive UI"
    ];
    sampleTasks.forEach(title => tasks.push(new Task(title)));
    renderTasks();
  } catch (err) {
    console.error("Error loading sample tasks:", err);
  }
}

// ===== Init =====
fetchSampleTasks();
