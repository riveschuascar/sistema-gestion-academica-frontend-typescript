import { StudentService } from "../services/student.service.js";
import { CourseService } from "../services/course.service.js";
import { EnrollmentService } from "../services/enrollment.service.js";
import { renderAllData } from "../ui/render.utils.js";
import { isNotEmpty } from "../utils/empty.validator.js";
import { isEmailValid } from "../utils/email.validator.js";

const studentService = new StudentService();
const courseService = new CourseService();
const enrollmentService = new EnrollmentService();

const showError = (elementId: string, message: string) => {
  const element = document.getElementById(elementId);
  if (element) {
    element.textContent = message;
  }
};

const clearError = (elementId: string) => {
  showError(elementId, "");
};

const closeModal = () => {
  const modalOverlay = document.getElementById("modal-overlay") as HTMLDivElement;
  const formContainer = document.getElementById("form-container") as HTMLDivElement;
  modalOverlay.style.display = "none";
  formContainer.innerHTML = "";
};

export const handleStudentSubmit = (event: Event) => {
  event.preventDefault();

  const name = (document.getElementById("modal-student-name") as HTMLInputElement).value;
  const email = (document.getElementById("modal-student-email") as HTMLInputElement).value;
  const ageValue = (document.getElementById("modal-student-age") as HTMLInputElement).value;
  const career = (document.getElementById("modal-student-career") as HTMLInputElement).value;
  const status = (document.getElementById("modal-student-status") as HTMLSelectElement).value as "active" | "inactive";

  if (!isNotEmpty(name) || !isNotEmpty(email) || !isNotEmpty(ageValue) || !isNotEmpty(career) || !isNotEmpty(status)) {
    showError("modal-student-error", "Todos los campos del estudiante son obligatorios.");
    return;
  }

  if (!isEmailValid(email)) {
    showError("modal-student-error", "Ingresa un correo electrónico válido.");
    return;
  }

  const age = Number(ageValue);
  if (Number.isNaN(age) || age <= 0) {
    showError("modal-student-error", "La edad debe ser un número válido mayor a cero.");
    return;
  }

  try {
    studentService.save({
      id: Date.now(),
      name,
      email,
      age,
      career,
      status
    });
    clearError("modal-student-error");
    closeModal();
    renderAllData();
  } catch (error) {
    showError("modal-student-error", (error as Error).message);
  }
};

export const handleCourseSubmit = (event: Event) => {
  event.preventDefault();

  const name = (document.getElementById("modal-course-name") as HTMLInputElement).value;
  const code = (document.getElementById("modal-course-code") as HTMLInputElement).value;
  const professor = (document.getElementById("modal-course-professor") as HTMLInputElement).value;
  const maxStudentsValue = (document.getElementById("modal-course-max-students") as HTMLInputElement).value;
  const state = (document.getElementById("modal-course-state") as HTMLSelectElement).value as "open" | "closed";

  if (!isNotEmpty(name) || !isNotEmpty(code) || !isNotEmpty(professor) || !isNotEmpty(maxStudentsValue) || !isNotEmpty(state)) {
    showError("modal-course-error", "Todos los campos del curso son obligatorios.");
    return;
  }

  const maxStudents = Number(maxStudentsValue);
  if (Number.isNaN(maxStudents) || maxStudents <= 0) {
    showError("modal-course-error", "La capacidad máxima debe ser un número válido mayor a cero.");
    return;
  }

  try {
    courseService.save({
      id: Date.now(),
      name,
      code,
      professor,
      maxStudents,
      state
    });
    clearError("modal-course-error");
    closeModal();
    renderAllData();
  } catch (error) {
    showError("modal-course-error", (error as Error).message);
  }
};

export const handleEnrollmentSubmit = (event: Event) => {
  event.preventDefault();

  const studentIdValue = (document.getElementById("modal-enrollment-student") as HTMLSelectElement).value;
  const courseIdValue = (document.getElementById("modal-enrollment-course") as HTMLSelectElement).value;
  const enrollmentDate = (document.getElementById("modal-enrollment-date") as HTMLInputElement).value;
  const state = (document.getElementById("modal-enrollment-state") as HTMLSelectElement).value as "enrolled" | "dropped";

  if (!isNotEmpty(studentIdValue) || !isNotEmpty(courseIdValue) || !isNotEmpty(enrollmentDate) || !isNotEmpty(state)) {
    showError("modal-enrollment-error", "Todos los campos de la inscripción son obligatorios.");
    return;
  }

  try {
    enrollmentService.save({
      id: Date.now(),
      studentId: Number(studentIdValue),
      courseId: Number(courseIdValue),
      enrollmentDate,
      state
    });
    clearError("modal-enrollment-error");
    closeModal();
    renderAllData();
  } catch (error) {
    showError("modal-enrollment-error", (error as Error).message);
  }
};