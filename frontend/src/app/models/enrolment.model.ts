import { Student } from './student.model';
import { Batch } from './batch.model';

export interface Enrolment {
  enrolmentId?: number;
  student: Student;
  batch: Batch;
  enrolmentDate: string;
  status: string;
  attendancePercentage: number;
  remarks: string | null;
}

export interface EnrolmentRequest {
  student: { studentId: number };
  batch: { batchId: number };
  enrolmentDate: string;
  status: string;
  attendancePercentage: number;
  remarks: string | null;
}