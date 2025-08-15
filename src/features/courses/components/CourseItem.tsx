import type { FC } from "react";
import type { Course } from "@/types/course";

/**
 * Props for CourseItem component
 */
interface CourseItemProps {
  /** Course data to display */
  course: Course;
  /** Whether the course is currently selected */
  isSelected: boolean;
  /** Click handler function */
  onClick: () => void;
}

/**
 * Course item component for displaying individual course information
 */
const CourseItem: FC<CourseItemProps> = ({ course, isSelected }) => {
  return (
    <div
      className={`p-3 rounded-md border ${
        isSelected ? "bg-blue-100 border-blue-300" : "bg-gray-50 border-gray-200"
      }`}>
      <h3 className="font-medium">{course.code}</h3>
      <p className="text-sm">{course.name}</p>
    </div>
  );
};

export default CourseItem;
