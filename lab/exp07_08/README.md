# Experiment 07 & 08 – ES6, DOM Manipulation, and Event Handling

> **Note:** Experiments 07 and 08 are combined into a single experiment as per the course structure.

## Course Outcome
CO2 – Create and build web pages and applications

## Objective
Apply ES6 features, DOM manipulation, and event handling to build interactive web pages.

## Files
| File | Description |
|------|-------------|
| `index.html` | Main demo page with all sections |
| `app.js` | ES6 To-Do List app (class, spread, delegation) |

## Topics Covered

### Part A — ES6 Features
| Feature | Example |
|---------|---------|
| `let`/`const` | Block-scoped variables |
| Arrow functions | `const square = n => n * n` |
| Template literals | `` `Hello, ${name}!` `` |
| Destructuring | `const [first, ...rest] = arr` |
| Spread/Rest | `const merged = [...a, ...b]` |
| Default params | `function greet(n = "Student")` |
| Classes | `class Task { toggle() {...} }` |
| Inheritance | `class Dog extends Animal` |
| `async`/`await` | Simulated API fetch |

### Part B — DOM Manipulation
- Selecting: `getElementById`, `querySelector`, `querySelectorAll`
- Content: `textContent`, `innerHTML`
- Attributes: `dataset`, `getAttribute`
- Styles: `style`, `classList.toggle`
- Creating: `createElement`, `appendChild`, `append`
- Traversal: `closest`, `parentElement`, `children`

### Part C — Event Handling
- `addEventListener` (recommended)
- Mouse events: `click`, `dblclick`, `mouseenter`, `mouseleave`
- Keyboard events: `keydown`, `keyup`
- Form events: `submit`, `input`, `preventDefault`
- Event bubbling & `stopPropagation`
- Event delegation via `closest()` + `dataset`

## How to Run
Open `index.html` in a browser (use VS Code Live Server for `type="module"` support).

## Source
[Exp 07/08 – ES6, DOM & Event Handling](https://upessocs.github.io/Lectures/Backend%20Development/Lab/Exp%2007_08%20ES6,%20DOM%20Manipulation,%20and%20Event%20Handling.md)
