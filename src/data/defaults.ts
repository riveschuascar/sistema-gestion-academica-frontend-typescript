import type { Student } from "../models/student.js";
import type { Course } from "../models/course.js";

export const defaultStudents: Student[] = [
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

export const defaultCourses: Course[] = [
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