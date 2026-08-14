# Interactive Multi-Step Form Wizard

A responsive, multi-step form built with Vanilla JavaScript featuring step-by-step validation, smooth CSS transitions, and a dynamic progress bar. 
It includes a final review summary and built-in autosave using `localStorage` to ensure users never lose their progress.

## ✨ Features

- **Step-by-Step Navigation:** Clean UI dividing a long form into manageable chunks.
- **Dynamic Progress Bar:** Visual indicators update automatically as the user navigates through steps.
- **Client-Side Validation:** Prevents users from moving to the next step if required fields are missing or invalid.
- **Autosave Functionality:** Form data and current step progress are saved to `localStorage` on every input, so progress isn't lost if the page reloads.
- **Summary Review Step:** Displays all entered information for user verification before final submission.
- **Smooth Animations:** CSS transitions for sliding between steps seamlessly.
- **Zero Dependencies:** Built entirely with pure HTML, CSS, and Vanilla JavaScript.

## 🚀 Technologies Used

- **HTML5:** Semantic structure and built-in form validation attributes.
- **CSS3:** Custom styling, flexbox layout, and step transition animations.
- **Vanilla JavaScript (ES6+):** DOM manipulation, event handling, and `localStorage` integration.

## 📁 Project Structure

```text
├── index.html   # Main HTML layout and form structure
├── style.css    # CSS styling, variables, and animations
├── script.js    # Form logic, validation, and autosave functionality
└── README.md    # Project documentation

## 🛠️ How to Run Locally

```text
Since this project uses plain HTML, CSS, and JS, you don't need to install any packages or set up a build pipeline.

Simply double-click on index.html to open it in your default web browser, or use an extension like VS Code Live Server.
