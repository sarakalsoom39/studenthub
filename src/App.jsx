import { useEffect, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import Icon from "./components/Icon.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AddStudent from "./pages/AddStudent.jsx";
import EditStudent from "./pages/EditStudent.jsx";
import AllStudents from "./pages/AllStudents.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import { useStudents } from "./context/StudentContext.jsx";

const THEME_KEY = "studenthub_theme";

export default function App() {
  const { toast } = useStudents();
  const location = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || "light");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Apply the theme to <html data-theme="..."> and remember it.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // Scroll to the top and close the mobile menu whenever the page changes.
  useEffect(() => {
    window.scrollTo(0, 0);
    setSidebarOpen(false);
  }, [location.pathname]);

  const toggleTheme = () => setTheme((current) => (current === "light" ? "dark" : "light"));

  return (
    <div className="app-shell">
      <Sidebar
        theme={theme}
        onToggleTheme={toggleTheme}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main">
        <Header onOpenMenu={() => setSidebarOpen(true)} />

        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-student" element={<AddStudent />} />
            <Route path="/edit-student/:id" element={<EditStudent />} />
            <Route path="/students" element={<AllStudents />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="footer">
          <span>&copy; {new Date().getFullYear()} StudentHub. All rights reserved.</span>
          <span className="footer-links">
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </span>
        </footer>
      </div>

      {/* Toast message (success / error feedback) */}
      {toast && (
        <div className={`toast ${toast.type}`} role="status">
          <Icon name={toast.type === "success" ? "checkCircle" : "alert"} size={18} />
          {toast.message}
        </div>
      )}
    </div>
  );
}
