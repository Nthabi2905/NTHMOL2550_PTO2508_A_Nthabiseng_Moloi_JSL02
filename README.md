# JSL02 Project Brief: Task Input and Status Validation System

A JavaScript-powered task entry and validation system built as an enhancement to a Kanban Board UI. This project focuses on structured user input handling, validation logic, reusable functions, and clean code principles using vanilla JavaScript.

Built as part of my coursework with CodeSpace Academy.

## 📌 Project Overview

This project expands on a previously designed Kanban UI (JSL01) by introducing interactive JavaScript functionality.

The goal was to:

- Collect structured task input from users

- Enforce strict status validation rules

- Store task data consistently

- Display completed tasks dynamically in the console

The system ensures reliable data entry by validating user input in real time and preventing incorrect task statuses.

## 🚀 Core Features

Prompts the user to input two tasks

1. Collects:

- Task title

- Task description

- Task status

2. Automatically converts status input to lowercase

3. Validates status against allowed values:

- todo

- doing

- done

4. Re-prompts the user until valid input is entered

5. Stores tasks in an array structure

6. Logs completed tasks to the console

7. Displays a motivational message if no tasks are completed

8. Includes favicon implementation for improved UI polish

9. Fully responsive Kanban UI (from JSL01)

## 🛠️ Technologies Used

- HTML5 – Application structure

- Tailwind CSS (CDN) – Responsive styling

- Vanilla JavaScript – Input handling & validation logic

- Google Fonts (Plus Jakarta Sans) – Typography

- VS Code – Development environment

- Browser DevTools – Debugging and console testing

## 📂 Project Structure

'''
JSL02-2025-MAIN
│
├── assets
│ ├── favicon.svg
│ ├── icon-board.svg
│ └── logo-light.svg
│
├── explainer-images
│ ├── title-prompt.png
│ ├── invalid-status.png
│ ├── completed-task-log.png
│ └── no-completed-tasks-log.png
│
├── index.html
├── script.js
└── README.md
'''

## 📸 Application Walkthrough

1. Task Title Prompt

The system first prompts the user to enter task details.

![title prompt](./explainer-images/title%20prompt.png)

2. Invalid Status Handling

If the user enters a status other than todo, doing, or done, the system alerts the user and re-prompts until a valid value is entered.

![invalid status](./explainer-images/invalid%20status.png)

This ensures:

- Data consistency

- Improved reliability

- Reduced input errors

3. Completed Task Console Output

If a task is marked as done, it is logged in the console.

![invalid status](./explainer-images/completed%20task%20log.png)

4. No Completed Tasks Scenario

If no tasks are completed, the system displays:

No tasks completed, let's get to work!

![invalid status](./explainer-images/no%20completed%20tasks%20log.png)

## 🧠 Technical Highlights

Input Normalisation

All status inputs are converted to lowercase before validation to prevent case-sensitivity issues.

'''
status = status.toLowerCase();
'''

Reusable Validation Function

A dedicated function ensures only valid statuses are accepted:

'''
function getValidStatus() {
let status;
while (true) {
status = prompt("Enter task status (todo, doing, done):").toLowerCase();
if (status === "todo" || status === "doing" || status === "done") {
return status;
}
alert("Invalid status. Please enter todo, doing, or done.");
}
}
'''

## 📌 How It Works

1. The browser prompts the user to enter:

- Task 1 title

- Task 1 description

- Task 1 status

2. Status input is validated using a reusable function.

3. The process repeats for Task 2.

4. Completed tasks are filtered and logged in the console.

5. If none are completed, a motivational message is displayed.

To view results:

- Open index.html in your browser

- Right-click → Inspect

- Navigate to the Console tab

## ▶️ How to Run the Project

1. Clone or download this repository

2. Open the project folder in VS Code (recommended)

3. Open index.html in your browser

4. Follow the prompt inputs

5. Open DevTools → Console to view output

No build tools or installations required.

## 🔁 Continuous Improvement

Following feedback from the previous project (JSL01), a favicon was added for completeness and professional polish:

'''

<link rel="icon" type="image/svg+xml" href="assets/favicon.svg">

'''

## 🎯 Learning Outcomes

- Through this project, I strengthened my understanding of:

- While loops for repeated validation

- Conditional logic using if statements

- Creating reusable functions

- Array manipulation using .push()

- Iterating using .forEach()

- Writing clean, structured JavaScript

- Debugging using browser developer tools

- Improving UX through input validation

## 📜 License

© 2025 JSL02 – Task Input & Status Validation System
Created as part of CodeSpace Academy coursework.
For educational purposes.

If you'd like next, I can:

🔥 Refine this to senior-level polish

🚀 Help you write a powerful GitHub profile bio

💼 Help you position this alongside your STEM + robotics leadership work to create a strong hybrid tech-education brand

You’re building something bigger than just assignments here 👀
