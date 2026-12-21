import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

// Shows a list of students with Edit / Delete buttons.
// Props:
//   students    - the rows to display (already filtered and paginated by the parent)
//   startIndex  - number of rows before this page, so "#" keeps counting across pages
//   onEdit(id)  - called when the Edit button is clicked
//   onDelete(id)- called after the user confirms deletion
export default function StudentTable({ students, startIndex = 0, onEdit, onDelete, emptyMessage }) {
  const [studentToDelete, setStudentToDelete] = useState(null);

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon"><Icon name="users" size={34} /></span>
        <h3>No students found</h3>
        <p>{emptyMessage || "There are no student records to show right now."}</p>
        <Link to="/add-student" className="btn btn-primary">
          <Icon name="plus" size={16} /> Add Student
        </Link>
      </div>
    );
  }

  const confirmDelete = () => {
    onDelete(studentToDelete.id);
    setStudentToDelete(null);
  };

  return (
    <>
      <div className="table-wrap">
        <table className="students-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Semester</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={student.id}>
                <td>{startIndex + index + 1}</td>
                <td className="cell-name">{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>{student.semester}</td>
                <td>
                  <span className={`badge ${student.status.toLowerCase()}`}>{student.status}</span>
                </td>
                <td>
                  <div className="row-actions">
                    <button
                      className="action-btn edit"
                      onClick={() => onEdit(student.id)}
                      aria-label={`Edit ${student.name}`}
                      title="Edit"
                    >
                      <Icon name="edit" size={15} />
                    </button>
                    <button
                      className="action-btn delete"
                      onClick={() => setStudentToDelete(student)}
                      aria-label={`Delete ${student.name}`}
                      title="Delete"
                    >
                      <Icon name="trash" size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete confirmation dialog */}
      {studentToDelete && (
        <div className="modal-overlay" onClick={() => setStudentToDelete(null)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <span className="modal-icon"><Icon name="trash" size={26} /></span>
            <h3>Delete student?</h3>
            <p>
              Are you sure you want to delete <strong>{studentToDelete.name}</strong>? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setStudentToDelete(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={confirmDelete}>Yes, Delete</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
