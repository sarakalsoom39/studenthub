import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "./Icon.jsx";
import { COURSES, SEMESTERS, STATUSES } from "../data/constants.js";
import { useStudents } from "../context/StudentContext.jsx";

const EMPTY_FORM = { name: "", email: "", course: "", semester: "", status: "Active" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Reusable form used for both "Add Student" and "Edit Student".
// Props:
//   initialData - existing student values (edit mode) or undefined (add mode)
//   onSubmit    - receives the cleaned form values when validation passes
//   submitLabel - text of the submit button
//   isEdit      - true when editing (also used to ignore the student's own email in the duplicate check)
export default function StudentForm({ initialData, onSubmit, submitLabel, isEdit = false }) {
  const { emailExists } = useStudents();
  const navigate = useNavigate();
  const [values, setValues] = useState(initialData || EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear the error of the field being edited.
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();

    if (!name) newErrors.name = "Student name is required.";
    else if (name.length < 3) newErrors.name = "Name must be at least 3 characters.";

    if (!email) newErrors.email = "Email address is required.";
    else if (!EMAIL_PATTERN.test(email)) newErrors.email = "Please enter a valid email address.";
    else if (emailExists(email, isEdit ? initialData.id : null)) newErrors.email = "This email is already registered.";

    if (!values.course) newErrors.course = "Please select a course.";
    if (!values.semester) newErrors.semester = "Please select a semester.";
    if (!values.status) newErrors.status = "Please select a status.";

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSubmit({ ...values, name: values.name.trim(), email: values.email.trim() });
    if (!isEdit) {
      setValues(EMPTY_FORM); // reset the form after a successful add
      setErrors({});
    }
  };

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className={`form-group ${errors.name ? "has-error" : ""}`}>
          <label htmlFor="name">Student Name</label>
          <input id="name" name="name" type="text" placeholder="e.g. Ayesha Khan" value={values.name} onChange={handleChange} />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className={`form-group ${errors.email ? "has-error" : ""}`}>
          <label htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" placeholder="e.g. ayesha@test.com" value={values.email} onChange={handleChange} />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className={`form-group ${errors.course ? "has-error" : ""}`}>
          <label htmlFor="course">Course</label>
          <select id="course" name="course" value={values.course} onChange={handleChange}>
            <option value="">Select course</option>
            {COURSES.map((course) => <option key={course} value={course}>{course}</option>)}
          </select>
          {errors.course && <span className="error-text">{errors.course}</span>}
        </div>

        <div className={`form-group ${errors.semester ? "has-error" : ""}`}>
          <label htmlFor="semester">Semester</label>
          <select id="semester" name="semester" value={values.semester} onChange={handleChange}>
            <option value="">Select semester</option>
            {SEMESTERS.map((semester) => <option key={semester} value={semester}>{semester}</option>)}
          </select>
          {errors.semester && <span className="error-text">{errors.semester}</span>}
        </div>

        <div className={`form-group ${errors.status ? "has-error" : ""}`}>
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={values.status} onChange={handleChange}>
            {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
          {errors.status && <span className="error-text">{errors.status}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={() => navigate("/students")}>Cancel</button>
        <button type="submit" className="btn btn-primary">
          <Icon name={isEdit ? "check" : "plus"} size={16} /> {submitLabel}
        </button>
      </div>
    </form>
  );
}
