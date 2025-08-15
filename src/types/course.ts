/**
 * Course-related interfaces and types
 */

/**
 * Schedule entry for a course
 */
export interface ScheduleEntry {
  /** Day of the week */
  day: string;
  /** Start time in format "HH:MM" */
  startTime: string;
  /** End time in format "HH:MM" */
  endTime: string;
  /** Room location */
  room: string;
}

/**
 * Course information
 */
export interface Course {
  /** Unique identifier */
  id: string;
  /** Course code */
  code: string;
  /** Course name */
  name: string;
  /** Course instructor */
  instructor: string;
  /** Number of credits */
  credits: number;
  /** Schedule entries */
  schedule: ScheduleEntry[];
}
