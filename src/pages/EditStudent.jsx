import { Link, useNavigate, useParams } from "react-router-dom";
import StudentForm from "../components/StudentForm.jsx";
import Icon from "../components/Icon.jsx";
import { useStudents } from "../context/StudentContext.jsx";

export default function EditStudent() {
  const { id } = useParams(); // the :id from the URL
  const { getStudentById, updateStudent, showToast } = useStudents();
  const navigate = useNavigate();
  const student = getStudentById(id);

  // The id in the URL might not exist (for example after the student was deleted).
  if (!student) {
    return (
      <div className="page">
        <div className="card empty-state">
          <span className="empty-icon"><Icon name="alert" size={34} /></span>
          <h3>Student not found</h3>
          <p>This student record does not exist or was already deleted.</p>
          <Link to="/students" className="btn btn-primary">Back to All Students</Link>
        </div>
      </div>
    );
  }

  const handleUpdate = (values) => {
    updateStudent(student.id, values);
    showToast(`${values.name} was updated successfully!`);
    navigate("/students");
  };

  return (
    <div className="page">
      <div className="page-title">
        <h1>Edit Student</h1>
        <p>Update the details of {student.name}.</p>
      </div>
      <section className="card">
        <StudentForm initialData={student} onSubmit={handleUpdate} submitLabel="Save Changes" isEdit />
      </section>
    </div>
  );
}
