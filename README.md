# Minimalist Animated Calculator

A simple, beautifully designed calculator web application with subtle, satisfying animations, keyboard shortcuts, calculation history, and dark/light mode themes.

## ✨ Features

- **Clean & Minimalist Design**: Premium aesthetics with frosted glass backdrop blur, soft shadows, balanced typography, and responsive layout.
- **Simple & Smooth Animations**:
  - Tactile button press depth (`scale(0.91)`) with bouncy spring return.
  - Number input pop animation (`num-pop`).
  - Calculation result pulse flash (`result-calculated`).
  - Active operator persistent luminous badge.
  - Smooth slide-down history drawer with fade-in items.
  - Toast confirmation notifications.
  - Seamless dark/light mode transition.
- **Full Keyboard Support**:
  - `0` - `9`: Number input
  - `.` or `,`: Decimal point
  - `+`, `-`, `*`, `/`: Operators
  - `Enter` or `=`: Calculate
  - `Backspace`: Delete single character
  - `Escape` or `C`: Clear / All Clear
  - `%`: Percent calculation
- **Smart Math Logic**:
  - Prevents floating-point quirks (e.g. `0.1 + 0.2 = 0.3`).
  - Division by zero error handling.
  - Dynamic font auto-scaling for long numbers.
  - Number formatting with comma grouping.
- **Productivity Extras**:
  - Calculation History (saves past calculations in local storage, click any to restore).
  - One-click copy result to clipboard.
  - Dark and Light theme toggle.

## 🚀 How to Run

Simply open `index.html` in any modern web browser:
- Double-click `index.html` in your file explorer, or
- Serve it using any local static file server (e.g. `npx serve .` or Python's `python -m http.server`).
