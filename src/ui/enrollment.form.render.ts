import { StudentService } from "../services/student.service.js";
import { CourseService } from "../services/course.service.js";
import { handleEnrollmentSubmit } from "../handlers/submit.handlers.js";

const studentService = new StudentService();
const courseService = new CourseService();

export const createEnrollmentForm = (formContainer: HTMLDivElement) => {
  const students = studentService.findAll();
  const courses = courseService.findAll();

  let studentOptions = "<option value=''>Seleccione un estudiante</option>";
  students.forEach(student => {
    studentOptions += `<option value="${student.id}">${student.name} (${student.status})</option>`;
  });

  let courseOptions = "<option value=''>Seleccione un curso</option>";
  courses.forEach(course => {
    courseOptions += `<option value="${course.id}">${course.name} (${course.state})</option>`;
  });

  formContainer.innerHTML = `
    <form id="modal-enrollment-form">
      <label>Estudiante<select id="modal-enrollment-student" required>${studentOptions}</select></label>
      <label>Curso<select id="modal-enrollment-course" required>${courseOptions}</select></label>
      <label>Fecha<input id="modal-enrollment-date" type="date" required /></label>
      <label>Estado<select id="modal-enrollment-state" required>
        <option value="">Seleccione</option>
        <option value="enrolled">Inscrito</option>
        <option value="dropped">Retirado</option>
      </select></label>
      <div id="modal-enrollment-error" class="error"></div>
      <button type="submit">Agregar inscripción</button>
    </form>
  `;

  const form = document.getElementById("modal-enrollment-form") as HTMLFormElement;
  form.addEventListener("submit", handleEnrollmentSubmit);
};