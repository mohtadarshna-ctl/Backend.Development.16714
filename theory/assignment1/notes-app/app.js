// app.js — Assignment 01: Notes App
// Demonstrates: localStorage, sessionStorage, JSON.parse/stringify
// Course: CSFS3008P Backend Development | Unit 1 — L07

// ============================================================
// STORAGE LAYER — localStorage (persistent) + sessionStorage (tab-only)
// ============================================================

const STORAGE_KEY = "notes_app_data";

/**
 * Load notes from localStorage.
 * JSON.parse converts the stored JSON string back to a JS array.
 */
function loadNotes() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

/**
 * Save notes array to localStorage.
 * JSON.stringify converts the JS array to a JSON string for storage.
 */
function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  updateStorageInfo();
}

/**
 * sessionStorage demo — track how many notes were added this session.
 */
function getSessionCount() {
  return parseInt(sessionStorage.getItem("session_added") || "0");
}
function incrementSessionCount() {
  sessionStorage.setItem("session_added", getSessionCount() + 1);
}

// ============================================================
// CRUD OPERATIONS
// ============================================================

function addNote() {
  const title   = document.getElementById("noteTitle").value.trim();
  const content = document.getElementById("noteBody").value.trim();
  if (!title) {
    alert("Please enter a note title!");
    document.getElementById("noteTitle").focus();
    return;
  }

  const notes = loadNotes();
  const note  = {
    id:        Date.now(),                        // unique ID using timestamp
    title,
    content,
    createdAt: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
  };

  notes.unshift(note);                            // prepend newest first
  saveNotes(notes);
  incrementSessionCount();

  // Clear inputs
  document.getElementById("noteTitle").value = "";
  document.getElementById("noteBody").value  = "";
  document.getElementById("noteTitle").focus();

  renderNotes();
}

function deleteNote(id) {
  if (!confirm("Delete this note?")) return;
  const notes = loadNotes().filter(n => n.id !== id);
  saveNotes(notes);
  renderNotes();
}

function clearAll() {
  if (!confirm("Delete ALL notes? This cannot be undone.")) return;
  localStorage.removeItem(STORAGE_KEY);
  renderNotes();
}

// ============================================================
// RENDER
// ============================================================

function renderNotes() {
  const query  = document.getElementById("searchInput").value.toLowerCase();
  const notes  = loadNotes().filter(n =>
    n.title.toLowerCase().includes(query) ||
    n.content.toLowerCase().includes(query)
  );

  const grid = document.getElementById("notesGrid");
  document.getElementById("noteCount").textContent =
    `${notes.length} note${notes.length !== 1 ? "s" : ""}` +
    (getSessionCount() ? ` (+${getSessionCount()} this session)` : "");

  if (!notes.length) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <span class="emoji">${query ? "🔍" : "📋"}</span>
        <p>${query ? `No notes matching "${query}"` : "No notes yet. Add one above!"}</p>
      </div>`;
    return;
  }

  // Assign a colour per note (cycling)
  const colours = ["#3498db","#2ecc71","#e67e22","#9b59b6","#e74c3c","#1abc9c","#f39c12","#2c3e50"];

  grid.innerHTML = notes.map((note, i) => `
    <div class="note-card" style="border-left-color:${colours[i % colours.length]};">
      <button class="btn-delete" onclick="deleteNote(${note.id})" title="Delete note">✕</button>
      <h3>${escHtml(note.title)}</h3>
      <p>${escHtml(note.content) || '<em style="color:#bdc3c7;">No content</em>'}</p>
      <div class="meta">🕐 ${note.createdAt}</div>
    </div>`).join("");
}

// ============================================================
// HELPERS
// ============================================================

function escHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

function updateStorageInfo() {
  const raw   = localStorage.getItem(STORAGE_KEY) || "[]";
  const bytes = new Blob([raw]).size;
  const kb    = (bytes / 1024).toFixed(2);
  document.getElementById("storageInfo").innerHTML =
    `📦 Stored in <strong>localStorage</strong> (${kb} KB / ~5 MB limit). ` +
    `SessionStorage counter: <strong>${getSessionCount()} added this tab session</strong>.`;
}

// ============================================================
// KEYBOARD SHORTCUT — Ctrl+Enter to add note
// ============================================================

document.addEventListener("keydown", e => {
  if (e.ctrlKey && e.key === "Enter") addNote();
});

// ============================================================
// INIT
// ============================================================

window.addEventListener("DOMContentLoaded", () => {
  renderNotes();
  updateStorageInfo();
  document.getElementById("noteTitle").focus();

  // Demo: show stored JSON in console
  console.log("📦 localStorage JSON:", localStorage.getItem(STORAGE_KEY));
  console.log("🔑 sessionStorage counter:", sessionStorage.getItem("session_added"));
});
