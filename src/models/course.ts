export type CourseState = "open" | "closed";

export interface Course {
  id: number;
  name: string;
  code: string;
  professor: string;
  maxStudents: number;
  state: CourseState;
}