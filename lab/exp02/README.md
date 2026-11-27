# Experiment 02 – Create a Web Page with All Types of CSS

## Course Outcome
CO2 – Create and build web pages and applications

## Objective
- Understand Inline, Internal, and External CSS
- Apply all CSS selector types
- Implement Box Model, Flexbox, and CSS Grid layouts
- Understand specificity and inheritance
- Create animations and transitions

## Files
| File | Description |
|------|-------------|
| `index-external.html` | Part A – External CSS demo |
| `index-internal.html` | Part B – Internal CSS (`<style>` tag) |
| `index-inline.html`   | Part C – Inline CSS (`style=""` attribute) |
| `index-selectors.html`| Part D – All CSS selector types |
| `index-layout.html`   | Part E – Flexbox & CSS Grid layouts |
| `index-animations.html`| Part F – Transitions, keyframes & timing functions |
| `styles.css`          | External stylesheet used by Part A |

## CSS Priority (Cascade)
```
User Agent < External < Internal < Inline < !important
```

## Specificity Weights
| Selector | Weight |
|----------|--------|
| Inline style | 1000 |
| ID selector  | 100  |
| Class / attribute / pseudo-class | 10 |
| Element / pseudo-element | 1 |

## How to Run
1. Open each `.html` file in a browser or use VS Code Live Server.
2. Inspect styles in DevTools (F12 → Styles panel) to see cascade & specificity.

## Practice Tasks
1. Create a single page demonstrating all 3 CSS types
2. Write a page with ≥10 different CSS selectors
3. Build a website layout using Flexbox navbar + CSS Grid content
4. Create an animation gallery with hover transitions and spinner
5. Implement a dark-mode toggle using CSS class swapping

## Source
[Exp 02 – Cascading Style Sheets](https://upessocs.github.io/Lectures/Backend%20Development/Lab/Exp%2002%20Create%20a%20web%20page%20with%20all%20types%20of%20Cascading%20style%20sheets.md)
