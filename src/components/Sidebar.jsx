import { NavLink } from "react-router-dom";
import Icon from "./Icon.jsx";

// Each entry becomes one navigation link. "end" makes "/" match only the dashboard.
const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: "home", end: true },
  { to: "/add-student", label: "Add Student", icon: "plus" },
  { to: "/students", label: "All Students", icon: "users" },
  { to: "/about", label: "About", icon: "info" },
  { to: "/contact", label: "Contact", icon: "mail" },
];

export default function Sidebar({ theme, onToggleTheme, isOpen, onClose }) {
  return (
    <>
      <aside className={`sidebar ${isOpen ? "open" : ""}`} aria-label="Main navigation">
        <div className="sidebar-brand">
          <span className="brand-logo"><Icon name="cap" size={22} /></span>
          <span className="brand-name">StudentHub</span>
          <button className="icon-btn sidebar-close" onClick={onClose} aria-label="Close menu">
            <Icon name="close" size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle light and dark mode">
            <Icon name={theme === "dark" ? "moon" : "sun"} size={18} />
            <span className="toggle-label">{theme === "dark" ? "Dark mode" : "Light mode"}</span>
            <span className={`switch ${theme === "dark" ? "on" : ""}`}><span className="knob" /></span>
          </button>

          <div className="admin-profile">
            <span className="avatar">A</span>
            <div>
              <strong>Admin</strong>
              <span className="online"><i className="dot" /> Online</span>
            </div>
          </div>
        </div>
      </aside>
      {isOpen && <div className="backdrop" onClick={onClose} />}
    </>
  );
}
