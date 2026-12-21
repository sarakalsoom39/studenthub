# StudentHub - Student Management System

A React JS frontend project (BS Computer Science, 5th Semester). Built with React, JavaScript (JSX), CSS, React Router DOM, React Hooks and browser LocalStorage. No backend is needed.

## Features
- Dashboard with Total / Active / Inactive student counts that update automatically
- Add Student, All Students, Edit Student, Delete Student (full CRUD)
- Form validation (required fields, valid email, duplicate email check)
- Search by name or email, filter by course and status, working pagination (5 per page)
- Delete confirmation dialog, toast messages, empty states
- About and Contact pages (Contact form is validated and shows a success message)
- Light / Dark theme toggle (remembered after refresh)
- Responsive layout (sidebar becomes a slide-in menu on tablets and phones)
- 7 sample students on first launch; everything is saved in LocalStorage

## Run the project (VS Code)
1. Install Node.js (version 18 or newer) from https://nodejs.org
2. Open VS Code -> File -> Open Folder -> choose the `studenthub` folder
3. Open the terminal in VS Code (Terminal -> New Terminal) and run:

```bash
npm install
npm run dev
```

4. Open the address shown in the terminal (usually http://localhost:5173) in your browser.

To reset the sample data: browser DevTools -> Application -> Local Storage -> delete `studenthub_students`, then refresh.

## Upload to GitHub
1. Create a new empty repository on https://github.com (no README).
2. In the VS Code terminal inside the `studenthub` folder:

```bash
git init
git add .
git commit -m "StudentHub - React student management system"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/studenthub.git
git push -u origin main
```

(`node_modules` is ignored automatically by `.gitignore`.) Share the repository link with your teacher.

## Project structure
```
studenthub/
├── index.html
├── package.json
├── vite.config.js
├── public/favicon.svg
└── src/
    ├── main.jsx                 entry point (Router + Provider)
    ├── App.jsx                  layout, routes, theme, toast
    ├── App.css                  all styles (light/dark, responsive)
    ├── context/StudentContext.jsx   state + CRUD + LocalStorage
    ├── data/constants.js        courses, semesters, sample students
    ├── components/
    │   ├── Sidebar.jsx  Header.jsx  StatCard.jsx
    │   ├── StudentTable.jsx  StudentForm.jsx  Pagination.jsx
    │   └── Icon.jsx  Illustration.jsx
    └── pages/
        ├── Dashboard.jsx  AddStudent.jsx  EditStudent.jsx
        └── AllStudents.jsx  About.jsx  Contact.jsx  NotFound.jsx
```

## Viva guide - how the code works

**Data flow.** `StudentContext.jsx` holds the `students` array in `useState`. Its initial value is loaded from LocalStorage (or the sample data on first launch), and a `useEffect` saves the array back to LocalStorage whenever it changes. Every component reads the data with the custom hook `useStudents()`.

**CRUD functions (in StudentContext).**
- `addStudent` - new id = highest existing id + 1, so ids never repeat; appends the student.
- `updateStudent(id, data)` - `map()` over the list and replace the matching student.
- `deleteStudent(id)` - `filter()` keeps every student except that id.
- Read - pages receive `students` from the context and display them.

**Dashboard statistics.** `stats` is calculated with `useMemo` from the students array (`filter` by status), so the numbers change automatically after any add, edit or delete. No separate counting code is needed.

**Routing.** `main.jsx` wraps the app in `BrowserRouter`. `App.jsx` defines `<Routes>`: `/`, `/add-student`, `/edit-student/:id`, `/students`, `/about`, `/contact`. The sidebar uses `NavLink`, which adds the `active` class to the current page. The edit page reads `:id` with `useParams()`.

**StudentForm (reusable).** Used by both Add and Edit. Local state `values` stores the inputs and `errors` stores messages. `validate()` checks required fields, the email pattern and duplicate emails. On success it calls the `onSubmit` prop; in add mode it then resets the form.

**StudentTable.** Receives rows through props (`students`, `onEdit`, `onDelete`). The delete button opens a confirmation modal (`studentToDelete` state); only after "Yes, Delete" is `onDelete` called. Shows an empty state when the list is empty.

**Search, filters and pagination (AllStudents.jsx).** Step 1: `students.filter()` using search text + course + status. Step 2: `slice(startIndex, startIndex + 5)` gives the rows for the current page. `useEffect` returns to page 1 when search/filters change. `Pagination.jsx` is a small presentational component.

**Header search.** Typing in the header updates `searchTerm` in the context and navigates to All Students, where the same term filters the table.

**Theme.** `App.jsx` keeps `theme` in state, sets `data-theme` on `<html>`, and CSS variables in `App.css` switch colours.

**Hooks used.** `useState` (form values, filters, page, theme, menu), `useEffect` (save to LocalStorage, toast timer, theme, reset page), `useMemo` (stats), `useContext` (via `useStudents`), plus `useNavigate`, `useParams`, `useLocation` from React Router.
