# Assignment 01 — Notes App (LocalStorage + SessionStorage + JSON)

## Course
CSFS3008P — Backend Development | Unit 1 | L07: LocalStorage, SessionStorage and JSON

## Task
> Follow the tutorial and complete Task 12 — Build a Notes App  
> Source: [L07 LocalStorage SessionStorage and JSON](https://upessocs.github.io/Lectures/Backend%20Development/Theory/Unit%201/L07%20LocalStorage%20SessionStorage%20and%20JSON/)

## What This Demonstrates
| Concept | How Used |
|---------|----------|
| `localStorage` | Persist notes across browser sessions |
| `sessionStorage` | Count notes added in current tab session |
| `JSON.stringify()` | Convert notes array → string for storage |
| `JSON.parse()` | Convert stored string → JS array on load |
| CRUD in browser | Add, Read, Delete, Clear notes |
| Search/Filter | Live client-side filtering with `Array.filter` |

## Files
| File | Description |
|------|-------------|
| `notes-app/index.html` | UI — Add, search, delete notes |
| `notes-app/app.js` | Logic — localStorage, sessionStorage, JSON |

## How to Run
Simply open `notes-app/index.html` in a browser — **no server needed**.

```bash
# macOS
open notes-app/index.html

# Windows
start notes-app/index.html
```

## Key localStorage API Used
```javascript
// Save
localStorage.setItem("key", JSON.stringify(data));

// Load
const data = JSON.parse(localStorage.getItem("key") || "[]");

// Delete one key
localStorage.removeItem("key");

// Clear all
localStorage.clear();
```

## sessionStorage vs localStorage
| Feature | localStorage | sessionStorage |
|---------|-------------|----------------|
| Lifetime | Until manually cleared | Until tab is closed |
| Scope | Same origin, all tabs | Same origin, same tab only |
| Capacity | ~5 MB | ~5 MB |
| Use case | User preferences, notes | Tab-specific counters, temp state |

## Source
[https://upessocs.github.io/Lectures/Backend%20Development/Theory/Assignment%201.md](https://upessocs.github.io/Lectures/Backend%20Development/Theory/Assignment%201.md)
