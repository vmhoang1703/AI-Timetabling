import type { FC } from "react";
import type { Course } from "@/types/course";

/**
 * Props for CourseList component
 */
interface CourseListProps {
  /** List of courses to display */
  courses: Course[];
}

/**
 * Course list component for displaying a collection of courses
 */
const CourseList: FC<CourseListProps> = ({ courses }) => {
  if (courses.length === 0) {
    return <p className="text-gray-500">No courses available</p>;
  }

  return (
    <div className="space-y-2">
      {courses.map((course) => (
        <div key={course.id} className="p-2 border border-gray-200 rounded">
          <p>
            {course.code}: {course.name}
          </p>
        </div>
      ))}
    </div>
  );
};

export default CourseList;
