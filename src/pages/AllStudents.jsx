import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import Pagination from "../components/Pagination.jsx";
import StudentTable from "../components/StudentTable.jsx";
import { COURSES, ITEMS_PER_PAGE, STATUSES } from "../data/constants.js";
import { useStudents } from "../context/StudentContext.jsx";

export default function AllStudents() {
  const { students, searchTerm, setSearchTerm, deleteStudent, showToast } = useStudents();
  const navigate = useNavigate();
  const [courseFilter, setCourseFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Go back to page 1 whenever the search or a filter changes.
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, courseFilter, statusFilter]);

  // 1) Filter: search (name or email) + course + status
  const query = searchTerm.trim().toLowerCase();
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      !query || student.name.toLowerCase().includes(query) || student.email.toLowerCase().includes(query);
    const matchesCourse = !courseFilter || student.course === courseFilter;
    const matchesStatus = !statusFilter || student.status === statusFilter;
    return matchesSearch && matchesCourse && matchesStatus;
  });

  // 2) Paginate: slice out only the rows for the current page
  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages); // handles deleting the last row of the last page
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const visibleStudents = filteredStudents.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const hasFilters = searchTerm || courseFilter || statusFilter;

  const clearFilters = () => {
    setSearchTerm("");
    setCourseFilter("");
    setStatusFilter("");
  };

  const handleDelete = (id) => {
    deleteStudent(id);
    showToast("Student deleted successfully.");
  };

  return (
    <div className="page">
      <div className="page-title page-title-row">
        <div>
          <h1>All Students</h1>
          <p>Search, filter, edit or delete student records.</p>
        </div>
        <Link to="/add-student" className="btn btn-primary">
          <Icon name="plus" size={16} /> Add Student
        </Link>
      </div>

      <section className="card">
        <div className="filter-bar">
          <div className="search-box filter-search">
            <Icon name="search" size={18} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search by name or email"
            />
          </div>

          <select value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)} aria-label="Filter by course">
            <option value="">All Courses</option>
            {COURSES.map((course) => <option key={course} value={course}>{course}</option>)}
          </select>

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status">
            <option value="">All Status</option>
            {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>

          {hasFilters && (
            <button className="btn btn-ghost btn-sm" onClick={clearFilters}>
              <Icon name="close" size={14} /> Clear
            </button>
          )}
        </div>

        <StudentTable
          students={visibleStudents}
          startIndex={startIndex}
          onEdit={(id) => navigate(`/edit-student/${id}`)}
          onDelete={handleDelete}
          emptyMessage={
            hasFilters ? "No student matches your search or filters." : "Add your first student to get started."
          }
        />

        {filteredStudents.length > 0 && (
          <div className="table-footer">
            <span className="muted">
              Showing {startIndex + 1}-{startIndex + visibleStudents.length} of {filteredStudents.length} students
            </span>
            <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </div>
        )}
      </section>
    </div>
  );
}
