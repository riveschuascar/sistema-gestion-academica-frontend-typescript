import { StudentService } from "./services/student.service.js";
import { CourseService } from "./services/course.service.js";
import { EnrollmentService } from "./services/enrollment.service.js";
import { renderAllData } from "./ui/render.utils.js";
import { createStudentForm } from "./ui/student.form.render.js";
import { createCourseForm } from "./ui/course.form.render.js";
import { createEnrollmentForm } from "./ui/enrollment.form.render.js";
import { defaultStudents, defaultCourses } from "./data/defaults.js";

const studentService = new StudentService();
const courseService = new CourseService();

// Modal functions
const openModal = (type: string) => {
  modalOverlay.style.display = "flex";
  if (type === "student") {
    modalTitle.textContent = "Agregar Estudiante";
    createStudentForm(formContainer);
  } else if (type === "course") {
    modalTitle.textContent = "Agregar Curso";
    createCourseForm(formContainer);
  } else if (type === "enrollment") {
    modalTitle.textContent = "Agregar Inscripción";
    createEnrollmentForm(formContainer);
  }
};

const closeModal = () => {
  modalOverlay.style.display = "none";
  formContainer.innerHTML = "";
};

// Evitar tener datos vacios al iniciar la aplicación por primera vez
const initializeDefaults = () => {
  if (studentService.findAll().length === 0) {
    studentService.saveMany(defaultStudents);
  }

  if (courseService.findAll().length === 0) {
    courseService.saveMany(defaultCourses);
  }
};

const modalOverlay = document.getElementById("modal-overlay") as HTMLDivElement;
const modalClose = document.getElementById("modal-close") as HTMLSpanElement;
const formContainer = document.getElementById("form-container") as HTMLDivElement;
const modalTitle = document.getElementById("modal-title") as HTMLHeadingElement;
const addStudentBtn = document.getElementById("add-student-btn") as HTMLButtonElement;
const addCourseBtn = document.getElementById("add-course-btn") as HTMLButtonElement;
const addEnrollmentBtn = document.getElementById("add-enrollment-btn") as HTMLButtonElement;

// Event listeners
addStudentBtn.addEventListener("click", () => openModal("student"));
addCourseBtn.addEventListener("click", () => openModal("course"));
addEnrollmentBtn.addEventListener("click", () => openModal("enrollment"));
modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) {
    closeModal();
  }
});

initializeDefaults();
renderAllData();
