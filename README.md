# Calculator (HTML + CSS + JavaScript)

A clean, responsive calculator inspired by common tutorial patterns, but built without `eval` and with keyboard support.

## Features
- Basic operations: add, subtract, multiply, divide
- Utility: percent, sign toggle, clear
- Keyboard support: digits, operators (+ − × ÷ via +-*/ keys), Backspace, Enter, Esc
- Responsive, accessible UI

## Quick Start
Open `index.html` in your browser.

## File Structure
```
calculator/
├─ index.html
├─ style.css
└─ script.js
```

## Notes
- Floating point math is trimmed to reduce precision noise.
- Division by zero shows a friendly message and resets state on next input.
