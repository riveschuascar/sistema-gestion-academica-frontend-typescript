export type EnrollmentState = "enrolled" | "dropped";

export interface Enrollment {
  id: number;
  studentId: number;
  courseId: number;
  enrollmentDate: string;
  state: EnrollmentState;
}