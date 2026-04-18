import { StudentService } from "../services/student.service.js";
import { CourseService } from "../services/course.service.js";
import { EnrollmentService } from "../services/enrollment.service.js";
import { renderStudent } from "./students.render.js";
import { renderCourses } from "./courses.render.js";
import { renderEnrollments } from "./enrollments.render.js";

const studentService = new StudentService();
const courseService = new CourseService();
const enrollmentService = new EnrollmentService();

export const renderAllData = () => {
  renderStudent(studentService.findAll());
  renderCourses(courseService.findAll());
  renderEnrollments(enrollmentService.findAll(), studentService.findAll(), courseService.findAll());
};