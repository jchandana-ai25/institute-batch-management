export interface Course {
  courseId?: number;
  courseCode: string;
  title: string;
  category: string;
  durationHours: number;
  fee: number;
  description: string;
  active: boolean;
}