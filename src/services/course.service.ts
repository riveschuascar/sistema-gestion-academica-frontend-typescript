import { Course } from "../models/course.js";
import { LocalStorage } from "../utils/local.storage.js";

export class CourseService {
  private readonly storage = new LocalStorage<Course>("courses");

  findOne(filterBy: Partial<Course>): Course | undefined {
    return this.storage.findOneBy(filterBy);
  }

  findAll(): Course[] {
    return this.storage.findAll();
  }

  save(course: Course): void {
    const courses = this.storage.findAll();
    const existingId = this.findOne({ id: course.id });
    const existingCode = this.findOne({ code: course.code });

    if (existingId) {
      throw new Error("El ID del curso ya existe.");
    }

    if (existingCode) {
      throw new Error("El código del curso ya está registrado para otro curso.");
    }

    courses.push(course);
    this.storage.saveMany(courses);
  }

  saveMany(courses: Course[]): void {
    this.storage.saveMany(courses);
  }

  delete(id: number): void {
    this.storage.delete({ id });
  }
}