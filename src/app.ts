import type { Student } from "./models/student.js";
import type { Course } from "./models/course.js";
import { StudentService } from "./services/student.service.js";
import { CourseService } from "./services/course.service.js";
import { EnrollmentService } from "./services/enrollment.service.js";
import { renderStudent } from "./ui/students.render.js";
import { renderCourses } from "./ui/courses.render.js";
import { renderEnrollments } from "./ui/enrollments.render.js";
import { isNotEmpty } from "./utils/empty.validator.js";
import { isEmailValid } from "./utils/email.validator.js";

const studentService = new StudentService();
const courseService = new CourseService();
const enrollmentService = new EnrollmentService();

const defaultStudents: Student[] = [
  {
    id: 1,
    name: "Ana Pérez",
    email: "ana.perez@example.com",
    age: 21,
    career: "Ingeniería",
    status: "active"
  },
  {
    id: 2,
    name: "Luis Gómez",
    email: "luis.gomez@example.com",
    age: 22,
    career: "Arquitectura",
    status: "active"
  },
  {
    id: 3,
    name: "María López",
    email: "maria.lopez@example.com",
    age: 20,
    career: "Medicina",
    status: "inactive"
  },
  {
    id: 4,
    name: "Pedro Sánchez",
    email: "pedro.sanchez@example.com",
    age: 23,
    career: "Derecho",
    status: "inactive"
  }
];

const defaultCourses: Course[] = [
  {
    id: 1,
    name: "Matemáticas Avanzadas",
    code: "MATH-300",
    professor: "Dra. Rivera",
    maxStudents: 30,
    state: "open"
  },
  {
    id: 2,
    name: "Programación Web",
    code: "CS-101",
    professor: "Ing. Castillo",
    maxStudents: 25,
    state: "open"
  },
  {
    id: 3,
    name: "Historia Universal",
    code: "HIST-110",
    professor: "Prof. Mendoza",
    maxStudents: 40,
    state: "closed"
  },
  {
    id: 4,
    name: "Física Básica",
    code: "PHYS-120",
    professor: "Dr. Salas",
    maxStudents: 35,
    state: "closed"
  }
];

const showError = (elementId: string, message: string) => {
  const element = document.getElementById(elementId);
  if (element) {
    element.textContent = message;
  }
};

const clearError = (elementId: string) => {
  showError(elementId, "");
};

const populateEnrollmentOptions = () => {
  const studentSelect = document.getElementById("enrollment-student") as HTMLSelectElement;
  const courseSelect = document.getElementById("enrollment-course") as HTMLSelectElement;

  const students = studentService.findAll();
  const courses = courseService.findAll();

  studentSelect.innerHTML = "<option value=''>Seleccione un estudiante</option>";
  courseSelect.innerHTML = "<option value=''>Seleccione un curso</option>";

  students.forEach(student => {
    const option = document.createElement("option");
    option.value = String(student.id);
    option.textContent = `${student.name} (${student.status})`;
    studentSelect.appendChild(option);
  });

  courses.forEach(course => {
    const option = document.createElement("option");
    option.value = String(course.id);
    option.textContent = `${course.name} (${course.state})`;
    courseSelect.appendChild(option);
  });
};

const renderAllData = () => {
  renderStudent(studentService.findAll());
  renderCourses(courseService.findAll());
  renderEnrollments(enrollmentService.findAll(), studentService.findAll(), courseService.findAll());
  populateEnrollmentOptions();
};

const initializeDefaults = () => {
  if (studentService.findAll().length === 0) {
    studentService.saveMany(defaultStudents);
  }

  if (courseService.findAll().length === 0) {
    courseService.saveMany(defaultCourses);
  }
};

const studentForm = document.getElementById("student-form") as HTMLFormElement;
const courseForm = document.getElementById("course-form") as HTMLFormElement;
const enrollmentForm = document.getElementById("enrollment-form") as HTMLFormElement;

studentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = (document.getElementById("student-name") as HTMLInputElement).value;
  const email = (document.getElementById("student-email") as HTMLInputElement).value;
  const ageValue = (document.getElementById("student-age") as HTMLInputElement).value;
  const career = (document.getElementById("student-career") as HTMLInputElement).value;
  const status = (document.getElementById("student-status") as HTMLSelectElement).value as "active" | "inactive";

  if (!isNotEmpty(name) || !isNotEmpty(email) || !isNotEmpty(ageValue) || !isNotEmpty(career) || !isNotEmpty(status)) {
    showError("student-error", "Todos los campos del estudiante son obligatorios.");
    return;
  }

  if (!isEmailValid(email)) {
    showError("student-error", "Ingresa un correo electrónico válido.");
    return;
  }

  const age = Number(ageValue);
  if (Number.isNaN(age) || age <= 0) {
    showError("student-error", "La edad debe ser un número válido mayor a cero.");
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
    clearError("student-error");
    studentForm.reset();
    renderAllData();
  } catch (error) {
    showError("student-error", (error as Error).message);
  }
});

courseForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = (document.getElementById("course-name") as HTMLInputElement).value;
  const code = (document.getElementById("course-code") as HTMLInputElement).value;
  const professor = (document.getElementById("course-professor") as HTMLInputElement).value;
  const maxStudentsValue = (document.getElementById("course-max-students") as HTMLInputElement).value;
  const state = (document.getElementById("course-state") as HTMLSelectElement).value as "open" | "closed";

  if (!isNotEmpty(name) || !isNotEmpty(code) || !isNotEmpty(professor) || !isNotEmpty(maxStudentsValue) || !isNotEmpty(state)) {
    showError("course-error", "Todos los campos del curso son obligatorios.");
    return;
  }

  const maxStudents = Number(maxStudentsValue);
  if (Number.isNaN(maxStudents) || maxStudents <= 0) {
    showError("course-error", "La capacidad máxima debe ser un número válido mayor a cero.");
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
    clearError("course-error");
    courseForm.reset();
    renderAllData();
  } catch (error) {
    showError("course-error", (error as Error).message);
  }
});

enrollmentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const studentIdValue = (document.getElementById("enrollment-student") as HTMLSelectElement).value;
  const courseIdValue = (document.getElementById("enrollment-course") as HTMLSelectElement).value;
  const enrollmentDate = (document.getElementById("enrollment-date") as HTMLInputElement).value;
  const state = (document.getElementById("enrollment-state") as HTMLSelectElement).value as "enrolled" | "dropped";

  if (!isNotEmpty(studentIdValue) || !isNotEmpty(courseIdValue) || !isNotEmpty(enrollmentDate) || !isNotEmpty(state)) {
    showError("enrollment-error", "Todos los campos de la inscripción son obligatorios.");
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
    clearError("enrollment-error");
    enrollmentForm.reset();
    renderAllData();
  } catch (error) {
    showError("enrollment-error", (error as Error).message);
  }
});

initializeDefaults();
renderAllData();
