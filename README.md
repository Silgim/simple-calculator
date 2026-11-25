# CalcCraft — Minimalist Animated Calculator Web App

A modern, distraction-free web calculator and multi-page web application featuring fluid micro-animations, keyboard shortcuts, calculation history, and dark/light themes.

---

## 🌐 Pages & Structure

- **[index.html](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/index.html)**: **Home Page** — Welcome hero section, live interactive preview showcase, feature breakdown, and quick navigation.
- **[calculator.html](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/calculator.html)**: **Calculator Page** — The full, dedicated calculator app with tactile animations, calculation history drawer, and keyboard support.
- **[about.html](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/about.html)**: **About Page** — Project philosophy, animation mechanics breakdown, keyboard shortcuts reference table, and technical stack details.
- **[style.css](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/style.css)**: Shared responsive design system, CSS variables, glassmorphism, and keyframe animations.
- **[script.js](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/script.js)**: Calculator math engine, precision formatting, local storage history, and cross-page theme management.

---

## ✨ Key Features

- **Multi-Page Navigation**: Clean sticky navigation bar with active state pills and theme switcher across all pages.
- **Micro-Animations**:
  - Tactile spring-compression button feedback (`scale(0.91)`).
  - Number pop animation on keystrokes.
  - Calculation pulse flash on equals (`=`).
  - Slide-down calculation history drawer.
- **Keyboard-First Controls**:
  - `0 - 9`: Digits
  - `+ - * /`: Basic math operators
  - `Enter` or `=`: Compute result
  - `Backspace`: Delete last digit
  - `Escape` or `C`: Clear / All-Clear
  - `%`: Percentage calculation
  - `.`: Decimal point
- **Adaptive Themes**: Dark mode and Light mode with instant persistence in `localStorage`.
- **Zero Dependencies**: Pure HTML5, CSS3, and modern vanilla JavaScript.

---

## 🚀 How to Run

Double-click **[index.html](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/index.html)** in your file explorer to open the Home page in any web browser.
