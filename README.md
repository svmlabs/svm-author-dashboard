# SVM Labs Author Dashboard (Level 4)

A secure, data-driven analytics dashboard built for the SVM Labs Author Portal. This project demonstrates Level 4 engineering concepts, transitioning from static layouts to dynamic, state-managed web applications.

## Core Features
* CSS Grid Architecture: Implements a responsive, two-column dashboard layout (Sidebar & Main Content) that collapses elegantly on mobile devices.
* Asynchronous Data Fetching: Utilizes the JS `fetch()` API and `async/await` to retrieve mock author metrics from a REST API (JSONPlaceholder).
* Dynamic DOM Rendering: Parses JSON arrays using `.map()` to dynamically generate and inject HTML article cards into the UI.
* Real-Time State Management: Stores fetched API data in a global state variable, allowing users to filter articles instantly via a search input without requiring additional network requests.
* Defensive Programming: Implements `try...catch` blocks to gracefully handle network failures and display user-friendly error messages.

## Tech Stack
* Frontend: HTML5, CSS3 (CSS Grid/Flexbox), Vanilla JavaScript (ES6+)
* Interactivity: Async/Await, Array Methods (.map, .filter), Event Listeners
* Version Control: Git & GitHub
* Environment: Built entirely via a mobile development environment (Termux + Acode)

## Getting Started
1. Clone the repository:
   git clone https://github.com/svmlabs/svm-author-dashboard.git
2. Navigate to the directory:
   cd svm-author-dashboard
3. Open `index.html` in your browser. (Requires an active internet connection to fetch the mock API data).

## Development Log
* SVML-301 | Initialize Project & Implement CSS Grid Dashboard UI
* SVML-302 | Fetch Dashboard Data via Mock REST API
* SVML-303 | Dynamically Render Author Metrics Cards
* SVML-304 | Implement Real-Time Search Filtering

---
Copyright 2026 SVM Labs. Protecting Originality.