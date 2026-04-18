import { Course } from "../models/course.js";

export const renderCourses = (courses: Course[]): void => {
  const table = document.getElementById("courses-table")!;
  table.innerHTML = "";

  courses.forEach(course => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${course.name}</td>
      <td>${course.code}</td>
      <td>${course.professor}</td>
      <td>${course.maxStudents}</td>
      <td>${course.state}</td>
    `;
    table.appendChild(row);
  });
};
