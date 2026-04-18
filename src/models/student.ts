export type StudentStatus = "active" | "inactive"

export interface Student {
  id: number;
  name: string;
  email: string;
  age: number;
  career: string;
  status: StudentStatus;
}