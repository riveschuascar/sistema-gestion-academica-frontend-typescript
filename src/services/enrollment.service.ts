import { Enrollment } from "../models/enrollment.js";
import { LocalStorage } from "../utils/local.storage.js";
import { StudentService } from "./student.service.js";
import { CourseService } from "./course.service.js";
import { isCourseOpen } from "../utils/course.validator.js";
import { isStudentActive } from "../utils/student.validator.js";

export class EnrollmentService {
  private readonly storage = new LocalStorage<Enrollment>("enrollments");
  private readonly userService = new StudentService();
  private readonly courseService = new CourseService();

  findOne(filterBy: Partial<Enrollment>): Enrollment | undefined {
    return this.storage.findOneBy(filterBy);
  }

  findAll(): Enrollment[] {
    return this.storage.findAll();
  }

  save(enrollment: Enrollment): void {
    const enrollments = this.storage.findAll();
    const student = this.userService.findOne({ id: enrollment.studentId });
    if (!student) {
      throw new Error("El estudiante no existe.");
    }
    if (!isStudentActive(student)) {
      throw new Error("El estudiante no está activo para inscribirse en cursos.");
    }
    const course = this.courseService.findOne({ id: enrollment.courseId });
    if (!course) {
      throw new Error("El curso no existe.");
    }
    if (!isCourseOpen(course)) {
      throw new Error("El curso no está abierto para inscripciones.");
    }
    const existingEnrollment = this.storage.findOneBy({ studentId: enrollment.studentId, courseId: enrollment.courseId });
    if (existingEnrollment) {
      throw new Error("El estudiante ya está inscrito en este curso.");
    }

    enrollments.push(enrollment);
    this.storage.saveMany(enrollments);
  }

  saveMany(enrollments: Enrollment[]): void {
    this.storage.saveMany(enrollments);
  }

  delete(id: number): void {
    this.storage.delete({ id });
  }
}