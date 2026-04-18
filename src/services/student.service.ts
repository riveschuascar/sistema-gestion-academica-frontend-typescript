import { Student } from "../models/student.js";
import { LocalStorage } from "../utils/local.storage.js";

export class StudentService {
  private readonly storage = new LocalStorage<Student>("students");

  findOne(filterBy: Partial<Student>): Student | undefined {
    return this.storage.findOneBy(filterBy);
  }

  findAll(): Student[] {
    return this.storage.findAll();
  }

  save(student: Student): void {
    const students = this.storage.findAll();
    const existingEmail = this.findOne({ email: student.email });
    const existingId = this.findOne({ id: student.id });

    if (existingId) {
      throw new Error("El ID del estudiante ya existe.");
    }
    if (existingEmail) {
      throw new Error("El correo electrónico ya está registrado para otro estudiante.");
    }

    students.push(student);
    this.storage.saveMany(students);
  }

  saveMany(students: Student[]): void {
    this.storage.saveMany(students);
  }

  delete(id: number): void {
    this.storage.delete({ id });
  }
}