import { Enrollment } from "../models/enrollment.js";
import { Student } from "../models/student.js";
import { Course } from "../models/course.js";

const getStudentName = (students: Student[], studentId: number): string => {
  const student = students.find(item => item.id === studentId);
  return student ? student.name : "Estudiante no encontrado";
};

const getCourseName = (courses: Course[], courseId: number): string => {
  const course = courses.find(item => item.id === courseId);
  return course ? course.name : "Curso no encontrado";
};

export const renderEnrollments = (
  enrollments: Enrollment[],
  students: Student[],
  courses: Course[]
): void => {
  const table = document.getElementById("enrollments-table")!;
  table.innerHTML = "";

  enrollments.forEach(enrollment => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${getStudentName(students, enrollment.studentId)}</td>
      <td>${getCourseName(courses, enrollment.courseId)}</td>
      <td>${enrollment.enrollmentDate}</td>
      <td>${enrollment.state}</td>
    `;
    table.appendChild(row);
  });
};
