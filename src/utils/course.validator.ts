import { Course, CourseState } from "../models/course.js";

export const isCourseOpen = (course: Course): boolean => {
  const requiredState: CourseState = "open";
  return course.state === requiredState;
};