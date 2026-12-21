# StudentHub - Student Management System

A React JS frontend project developed by **Sara Kalsoom** (`sarakalsoom39`). Built with React, Vite, JavaScript (JSX), CSS, React Router DOM, React Hooks, and browser LocalStorage. No backend is required.

**GitHub Repository:** https://github.com/sarakalsoom39/studenthub

## Features
- **Dashboard:** Displays Total, Active, and Inactive student counts that update automatically (starts with 7 sample students: 5 Active, 2 Inactive).
- **Full CRUD Operations:** Add Student, View All Students, Edit Student, and Delete Student.
- **Form Validation:** Checks required fields, valid email format, and prevents duplicate email entries.
- **Search, Filter & Pagination:** Search by name or email, filter by course and status, with working pagination (5 records per page).
- **UI Feedback:** Delete confirmation dialog, toast notifications, and empty states.
- **Additional Pages:** About and Contact pages (with form validation and success message).
- **Light / Dark Theme:** Toggle between Light and Dark modes (saved automatically in LocalStorage via `studenthub_theme`).
- **Responsive Design:** Sidebar converts into a slide-in menu on tablets and mobile devices.
- **Persistent Storage:** All student records are stored in browser LocalStorage.

## How to Run Locally (VS Code)
1. Make sure **Node.js** (version 18 or newer) is installed from [nodejs.org](https://nodejs.org).
2. Open VS Code -> **File -> Open Folder** -> select the `studenthub` folder.
3. Open a new terminal in VS Code (**Terminal -> New Terminal**) and run:

```bash
npm install
npm run dev