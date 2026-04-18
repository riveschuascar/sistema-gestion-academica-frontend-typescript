import { Student } from "../models/student.js";

export const renderStudent = (students: Student[]): void => {
  const table = document.getElementById("students-table")!;

  table.innerHTML = "";

  students.forEach(student => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${student.career}</td>
      <td>${student.age}</td>
      <td>${student.status}</td>
    `;

    table.appendChild(row);
  });
}