import { Routes } from '@angular/router';
import { CourseList } from './pages/course-list/course-list';
import { CourseForm } from './pages/course-form/course-form';
import { CourseDetail } from './pages/course-detail/course-detail';
import { TrainerList } from './pages/trainer-list/trainer-list';
import { TrainerForm } from './pages/trainer-form/trainer-form';
import { TrainerDetail } from './pages/trainer-detail/trainer-detail';
import { StudentList } from './pages/student-list/student-list';
import { StudentForm } from './pages/student-form/student-form';
import { StudentDetail } from './pages/student-detail/student-detail';
import { BatchList } from './pages/batch-list/batch-list';
import { BatchForm } from './pages/batch-form/batch-form';
import { BatchDetail } from './pages/batch-detail/batch-detail';
import { EnrolmentList } from './pages/enrolment-list/enrolment-list';
import { EnrolmentForm } from './pages/enrolment-form/enrolment-form';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'courses', pathMatch: 'full' },

  { path: 'courses', component: CourseList },
  { path: 'courses/new', component: CourseForm },
  { path: 'courses/:id', component: CourseDetail },
  { path: 'courses/:id/edit', component: CourseForm },

  { path: 'trainers', component: TrainerList },
  { path: 'trainers/new', component: TrainerForm },
  { path: 'trainers/:id', component: TrainerDetail },
  { path: 'trainers/:id/edit', component: TrainerForm },

  { path: 'students', component: StudentList },
  { path: 'students/new', component: StudentForm },
  { path: 'students/:id', component: StudentDetail },
  { path: 'students/:id/edit', component: StudentForm },

  { path: 'batches', component: BatchList },
  { path: 'batches/new', component: BatchForm },
  { path: 'batches/:id', component: BatchDetail },
  { path: 'batches/:id/edit', component: BatchForm },

  { path: 'enrolments', component: EnrolmentList },
  { path: 'enrolments/new', component: EnrolmentForm },
  { path: 'enrolments/:id/edit', component: EnrolmentForm },

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  
];