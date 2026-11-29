import { Batch } from './batch.model';

export interface DashboardSummary {
  activeCourses: number;
  activeTrainers: number;
  activeStudents: number;
  scheduledBatches: number;
  runningBatches: number;
  enrolledStudents: number;
  waitlisted: number;
  delayedBatches: number;
  upcomingBatches: Batch[];
}