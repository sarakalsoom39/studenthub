import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Icon from "./Icon.jsx";
import { useStudents } from "../context/StudentContext.jsx";

export default function Header({ onOpenMenu }) {
  const { searchTerm, setSearchTerm, stats } = useStudents();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  // Typing in the header search sends the user to the All Students page,
  // where the shared search term filters the table.
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    if (location.pathname !== "/students") navigate("/students");
  };

  return (
    <header className="header">
      <button className="icon-btn menu-btn" onClick={onOpenMenu} aria-label="Open menu">
        <Icon name="menu" size={22} />
      </button>

      <div className="search-box">
        <Icon name="search" size={18} />
        <input
          type="text"
          placeholder="Search students..."
          value={searchTerm}
          onChange={handleSearch}
          aria-label="Search students"
        />
      </div>

      <div className="header-actions">
        <div className="notification-wrap">
          <button
            className="icon-btn bell"
            onClick={() => setShowNotifications((open) => !open)}
            aria-label="Notifications"
            aria-expanded={showNotifications}
          >
            <Icon name="bell" size={20} />
            {stats.inactive > 0 && <span className="bell-dot" />}
          </button>

          {showNotifications && (
            <div className="notification-panel">
              <h4>Notifications</h4>
              <p><Icon name="users" size={16} /> {stats.total} students registered</p>
              <p><Icon name="checkCircle" size={16} /> {stats.active} students are active</p>
              <p><Icon name="alert" size={16} /> {stats.inactive} students are inactive</p>
            </div>
          )}
        </div>
        <span className="avatar" title="Admin">A</span>
      </div>
    </header>
  );
}
