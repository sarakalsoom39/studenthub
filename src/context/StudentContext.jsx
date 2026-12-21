import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { SAMPLE_STUDENTS } from "../data/constants.js";

const STORAGE_KEY = "studenthub_students";

const StudentContext = createContext(null);

// Read students from LocalStorage. Falls back to the sample data on first launch.
function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.warn("Could not read students from LocalStorage:", error);
  }
  return SAMPLE_STUDENTS;
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(loadStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [toast, setToast] = useState(null);

  // Save to LocalStorage every time the students list changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  // Hide the toast message automatically after 3 seconds.
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
  }, []);

  // CREATE: new id is always (highest existing id + 1) so ids never repeat.
  const addStudent = (studentData) => {
    const nextId = students.reduce((max, s) => Math.max(max, s.id), 0) + 1;
    const newStudent = { ...studentData, id: nextId };
    setStudents((prev) => [...prev, newStudent]);
    return newStudent;
  };

  // UPDATE: replace the student that has the matching id.
  const updateStudent = (id, updatedData) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...updatedData, id } : s)));
  };

  // DELETE: keep every student except the one with this id.
  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const getStudentById = (id) => students.find((s) => s.id === Number(id));

  // Used by the form to stop two students sharing one email.
  const emailExists = (email, ignoreId = null) =>
    students.some((s) => s.email.toLowerCase() === email.trim().toLowerCase() && s.id !== ignoreId);

  // Dashboard numbers are derived from the list, so they update automatically.
  const stats = useMemo(() => {
    const active = students.filter((s) => s.status === "Active").length;
    return { total: students.length, active, inactive: students.length - active };
  }, [students]);

  const value = {
    students,
    stats,
    searchTerm,
    setSearchTerm,
    addStudent,
    updateStudent,
    deleteStudent,
    getStudentById,
    emailExists,
    toast,
    showToast,
  };

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

// Custom hook so components can write: const { students } = useStudents();
export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) throw new Error("useStudents must be used inside <StudentProvider>");
  return context;
}
