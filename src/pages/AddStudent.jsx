import { useNavigate } from "react-router-dom";
import StudentForm from "../components/StudentForm.jsx";
import { useStudents } from "../context/StudentContext.jsx";

export default function AddStudent() {
  const { addStudent, showToast } = useStudents();
  const navigate = useNavigate();

  const handleAdd = (values) => {
    addStudent(values);
    showToast(`${values.name} was added successfully!`);
    navigate("/students"); // redirect to the All Students page
  };

  return (
    <div className="page">
      <div className="page-title">
        <h1>Add Student</h1>
        <p>Fill in the details below to register a new student.</p>
      </div>
      <section className="card">
        <StudentForm onSubmit={handleAdd} submitLabel="Add Student" />
      </section>
    </div>
  );
}
