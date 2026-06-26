# Technical Documentation: Password Complexity Checker

This document provides a detailed breakdown of the architecture, design choices, code structures, and logic flow of the **Password Complexity Checker** web application built for **Prodigy InfoTech Task-03**.

---

## 📖 Table of Contents
1. [Overview](#1-overview)
2. [Design and UI/UX Details](#2-design-and-uiux-details)
3. [JavaScript Logic & Regular Expressions](#3-javascript-logic--regular-expressions)
4. [Responsive Stylesheet (CSS) Overview](#4-responsive-stylesheet-css-overview)
5. [How to Deploy/Deliver](#5-how-to-deploydeliver)
6. [Future Expansion Suggestions](#6-future-expansion-suggestions)

---

## 1. Overview

The Password Complexity Checker is a lightweight, frontend-only application built using vanilla HTML5, CSS3, and JavaScript (ES6+). The core goal is to assess a password's strength instantly as the user types, indicating criteria match/failure and providing helpful guidelines to secure the password.

### Key Objectives
* **Real-time Feedback**: Zero-lag evaluation loop.
* **Low System Footprint**: Vanilla execution with no external library dependencies (no jQuery, Tailwind, or React).
* **Clear Guidelines**: High-visibility feedback indicators using clear iconography.
* **Accessibility**: Proper semantic markup and screen reader supports.

---

## 2. Design and UI/UX Details

### Design Language: Glassmorphic Dark-Mode
The checker is themed around modern, premium digital aesthetics:
* **Background Glow**: Large, blurred, low-opacity radial gradient blobs are rendered behind the central card. This adds depth without causing visual distraction.
* **Glassmorphism**: The container card utilizes `backdrop-filter: blur(20px)` and semi-transparent borders (`rgba(255, 255, 255, 0.07)`) to mimic premium frosted glass overlays.
* **Floating Form Label**: The password input utilizes the `:placeholder-shown` selector trick combined with peer selector animations to create an elegant floating label that shrinks and moves upward when the input is active or non-empty.

---

## 3. JavaScript Logic & Regular Expressions

The application parses password inputs inside an event listener bound to the `input` event of the input field.

### Regex Implementation Details
The evaluation criteria are determined using standard JavaScript regular expressions (`RegExp.prototype.test()`):

| Criterion | Regex / Logic | Purpose |
| :--- | :--- | :--- |
| **Minimum 8 characters** | `password.length >= 8` | Ensures password length is sufficient to resist brute-force search space indexing. |
| **Uppercase letter** | `/[A-Z]/` | Checks for at least one capital letter to increase character entropy. |
| **Lowercase letter** | `/[a-z]/` | Checks for at least one lowercase letter. |
| **Number** | `/[0-9]/` | Checks for at least one digit character. |
| **Special character** | `/[^A-Za-z0-9]/` | Matches any character that is **not** an English letter or number (e.g. spaces, symbols, punctuation). |

### Score Metrics
The score calculation is a simple count:
$$Score = \sum (Satisfied\ Rules)$$

The score corresponds to strength ratings as follows:
* **$Score \le 2$**: Weak (represented by Rose Red `#ef4444`).
* **$Score \in \{3, 4\}$**: Moderate (represented by Amber Orange `#f59e0b`).
* **$Score = 5$**: Strong (represented by Emerald Green `#10b981`).

### Main Code Flow
1. User interacts with password input (`keydown` / `paste` / `change` triggers `input` event).
2. The `input` listener extracts the raw text.
3. If text is empty, the `resetUI()` routine clears progress indicators and returns early.
4. If non-empty, checks are run against the 5 regular expression metrics.
5. The DOM structure for each checklist item updates:
   - Success state adds class `.valid` and swaps the checkmark/cross SVG icons.
6. The strength bar length and colors update based on the calculated score.
7. Suggestions are populated inside a custom container list based on failed metrics.

---

## 4. Responsive Stylesheet (CSS) Overview

* **CSS Custom Properties**: A centralized `:root` selector maintains consistent styling for colors, transitions, typography, and borders, facilitating quick UI styling updates.
* **Flexbox Layout**: Utilizes nested Flexboxes to center-align the application vertically and horizontally inside the viewport, preventing clipping on smaller monitors.
* **Progress Bar Transitions**: The progress indicator uses linear CSS width transitions so that strength progress adjustments look fluid rather than abrupt.
* **Mobile Responsiveness**: Uses `@media` breakpoints targeting devices width $480px$ and below, dynamically scaling down font sizes and outer paddings to ensure seamless display on mobile phones.

---

## 5. How to Deploy/Deliver

This task folder is entirely self-contained. To submit:
1. Ensure the folder name is kept intact.
2. Zip the folder `Password-Complexity-Checker/` containing `index.html`, `style.css`, `script.js`, `README.md`, and `DOCUMENTATION.md`.
3. Submit the zip archive to the Prodigy InfoTech evaluation portal.

---

## 6. Future Expansion Suggestions

Should you wish to expand this project further, consider implementing:
1. **Password Generator**: An option to auto-generate a cryptographically secure password meeting all criteria.
2. **Brute Force Estimator**: An indicator estimation showing how long it would take a GPU to crack the password.
3. **Have I Been Pwned API Integration**: Querying the password hash prefix to check if the password has leaked in historical data breaches.
