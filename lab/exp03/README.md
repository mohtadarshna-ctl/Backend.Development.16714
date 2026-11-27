# Experiment 03 – Create a Responsive Web Page with HTML and CSS

## Course Outcome
CO2 – Create and build web pages and applications

## Objective
Build a fully responsive web page from scratch using:
- HTML5 semantic elements
- CSS3 Flexbox & Grid
- Media Queries (no CSS frameworks)

## File
| File | Description |
|------|-------------|
| `index.html` | Fully responsive page — all tasks in one file |

## Tasks Completed
| Task | Description |
|------|-------------|
| 1 | HTML skeleton with viewport meta + styled `.site-header` |
| 2 | Flexbox row with 3 `.card`s (`flex: 1`) |
| 3 | Media query `@media (max-width: 768px)` → `flex-direction: column` |
| 4 | Responsive `<nav>` with two breakpoints (768px & 480px) |
| 5 | CSS Grid layout with 3 → 2 → 1 column breakpoints + sticky footer |

## Breakpoints
| Breakpoint | Layout |
|------------|--------|
| ≥ 1024px | 4-column grid |
| 768px–1023px | 3-column → 2-column grid, Flex column |
| ≤ 480px | 1-column, stacked nav |

## Exercises
1. Added ≥1024px breakpoint showing 4 columns
2. Responsive images in cards (`max-width: 100%; height: auto`)
3. `@media (prefers-color-scheme: dark)` dark mode

## How to Run
Open `index.html` in a browser and resize the window to see breakpoints in action.

## Viva Questions
1. What does the viewport meta tag do?
2. Difference between `max-width` and `min-width` in media queries?
3. What is mobile-first design?
4. When to use Flexbox vs CSS Grid?
5. What does `box-sizing: border-box` do?

## Source
[Exp 03 – Responsive Web Page](https://upessocs.github.io/Lectures/Backend%20Development/Lab/Exp%2003%20Create%20a%20Responsive%20Web%20page%20with%20HTML%20and%20CSS.md)
