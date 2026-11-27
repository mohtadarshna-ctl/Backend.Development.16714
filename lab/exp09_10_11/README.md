# Experiment 09, 10 & 11 – AJAX, JSON, XML & jQuery

> **Note:** Experiments 09, 10, and 11 are combined into a single experiment as per the course structure.

## Course
CSFS3008P | Duration: 3–4 Lab Hours

## Aim
Develop an interactive website using HTML, CSS, and JavaScript that retrieves and displays data asynchronously using AJAX, demonstrating XML & JSON processing, jQuery DOM manipulation, and client-server async communication.

## Files
| File | Description |
|------|-------------|
| `index.html` | Main Student Directory page |
| `style.css` | Stylesheet |
| `app.js` | Fetch API + jQuery AJAX logic |
| `students.json` | Sample student data (JSON) |
| `students.xml` | Sample student data (XML) |

## Experiment Parts
| Part | Description |
|------|-------------|
| A | Setup project folder and files |
| B | Populate JSON & XML with student records |
| C | Fetch API — JSON loader with error handling |
| D | Fetch API — XML loader with DOMParser |
| E | jQuery 3.7.1 CDN — `$.ajax()` JSON loader |
| F | Test: DevTools Network inspection |

## Practice Tasks Implemented
| Task | Level | Description |
|------|-------|-------------|
| 1 | Basic | Added `email` & `semester` to JSON/XML |
| 2 | Intermediate | Client-side search box filtering by name |
| 3 | Intermediate | Filter by course (native JS + jQuery) |

## ⚠️ How to Run
**Must use a local HTTP server** — Fetch API is blocked on `file://` protocol.

```bash
# Option 1: VS Code Live Server extension (recommended)
# Right-click index.html → "Open with Live Server"

# Option 2: Python
python3 -m http.server 8080
# Then open http://localhost:8080

# Option 3: Node.js npx
npx serve .
```

## Observation: Fetch API vs jQuery AJAX
| Feature | Fetch API | jQuery AJAX |
|---------|-----------|-------------|
| JSON parsing | `response.json()` | Auto (`dataType: "json"`) |
| XML parsing | Manual DOMParser | Auto jQuery |
| Error handling | Check `response.ok` | Separate `error` callback |
| Bundle size | 0 KB (built-in) | ~87 KB |

## Source
[Exp 09/10/11 – AJAX, JSON, XML & jQuery](https://upessocs.github.io/Lectures/Backend%20Development/Lab/Exp%2009_10_11.md)
