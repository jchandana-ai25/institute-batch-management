import { Course } from './course.model';
import { Trainer } from './trainer.model';

export interface Batch {
  batchId?: number;
  batchCode: string;
  course: Course;
  trainer: Trainer;
  startDate: string;
  endDate: string;
  mode: string;
  capacity: number;
  status: string;
}

// What we send to the backend: only the ids of the course and trainer
export interface BatchRequest {
  batchCode: string;
  course: { courseId: number };
  trainer: { trainerId: number };
  startDate: string;
  endDate: string;
  mode: string;
  capacity: number;
  status: string;
}

export interface BatchSummary {
  batchId: number;
  batchCode: string;
  capacity: number;
  enrolled: number;
  waitlisted: number;
  seatsAvailable: number;
}