import { Link, useNavigate } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import Illustration from "../components/Illustration.jsx";
import StatCard from "../components/StatCard.jsx";
import StudentTable from "../components/StudentTable.jsx";
import { useStudents } from "../context/StudentContext.jsx";

export default function Dashboard() {
  const { students, stats, deleteStudent, showToast } = useStudents();
  const navigate = useNavigate();

  // Show the 5 most recently added students.
  const recentStudents = [...students].reverse().slice(0, 5);

  const handleDelete = (id) => {
    deleteStudent(id);
    showToast("Student deleted successfully.");
  };

  return (
    <div className="page">
      {/* Welcome banner */}
      <section className="welcome-card">
        <div className="welcome-text">
          <h1>StudentHub</h1>
          <h2>Manage Students with Ease!</h2>
          <p>Welcome back, Admin. Add, update and track every student record in one simple place.</p>
          <Link to="/add-student" className="btn btn-primary">
            Add Student <Icon name="arrowRight" size={16} />
          </Link>
        </div>
        <Illustration />
      </section>

      {/* Statistics cards - values come from the context and update automatically */}
      <section className="stats-grid">
        <StatCard icon="users" value={stats.total} label="Total Students" tone="purple" />
        <StatCard icon="checkCircle" value={stats.active} label="Active Students" tone="green" />
        <StatCard icon="ban" value={stats.inactive} label="Inactive Students" tone="red" />
      </section>

      {/* Recent students */}
      <section className="card">
        <div className="card-head">
          <h3>Recent Students</h3>
          <div className="card-head-actions">
            <Link to="/students" className="link-btn">View all</Link>
            <Link to="/add-student" className="btn btn-primary btn-sm">
              <Icon name="plus" size={15} /> Add Student
            </Link>
          </div>
        </div>
        <StudentTable
          students={recentStudents}
          onEdit={(id) => navigate(`/edit-student/${id}`)}
          onDelete={handleDelete}
          emptyMessage="Add your first student to get started."
        />
      </section>
    </div>
  );
}
