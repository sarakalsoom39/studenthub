// Shared constants used by the form, filters and the table.

export const COURSES = [
  "BS Computer Science",
  "BS Software Engineering",
  "BS Information Technology",
  "BS Artificial Intelligence",
  "BS Data Science",
];

export const SEMESTERS = [
  "1st Semester",
  "2nd Semester",
  "3rd Semester",
  "4th Semester",
  "5th Semester",
  "6th Semester",
  "7th Semester",
  "8th Semester",
];

export const STATUSES = ["Active", "Inactive"];

// Number of rows shown per page in the students table.
export const ITEMS_PER_PAGE = 5;

// Student object structure (stored in LocalStorage as a JSON array):
// { id: number, name: string, email: string, course: string, semester: string, status: "Active" | "Inactive" }
export const SAMPLE_STUDENTS = [
  { id: 1, name: "Ayesha Khan", email: "ayesha@test.com", course: "BS Computer Science", semester: "5th Semester", status: "Active" },
  { id: 2, name: "Ali Raza", email: "ali@test.com", course: "BS Software Engineering", semester: "3rd Semester", status: "Active" },
  { id: 3, name: "Sara Ahmed", email: "sara@test.com", course: "BS Artificial Intelligence", semester: "2nd Semester", status: "Inactive" },
  { id: 4, name: "Hamza Malik", email: "hamza@test.com", course: "BS Information Technology", semester: "7th Semester", status: "Active" },
  { id: 5, name: "Fatima Noor", email: "fatima@test.com", course: "BS Data Science", semester: "4th Semester", status: "Active" },
  { id: 6, name: "Usman Tariq", email: "usman@test.com", course: "BS Computer Science", semester: "1st Semester", status: "Inactive" },
  { id: 7, name: "Zainab Sheikh", email: "zainab@test.com", course: "BS Software Engineering", semester: "6th Semester", status: "Active" },
];
