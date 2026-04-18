import { Student, StudentStatus } from "../models/student.js";

export const isStudentActive = (student: Student): boolean => {
  const requiredStatus: StudentStatus = "active";
  return student.status === requiredStatus;
}