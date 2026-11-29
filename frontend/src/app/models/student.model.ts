export interface Student {
  studentId?: number;
  studentCode: string;
  fullName: string;
  email: string;
  phone: string | null;
  qualification: string;
  registrationDate: string;
  status: string;
}