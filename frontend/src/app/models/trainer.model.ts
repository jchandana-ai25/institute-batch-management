export interface Trainer {
  trainerId?: number;
  trainerCode: string;
  fullName: string;
  email: string;
  phone: string | null;
  expertise: string;
  active: boolean;
}