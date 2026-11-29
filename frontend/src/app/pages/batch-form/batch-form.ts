import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { BatchRequest } from '../../models/batch.model';
import { Course } from '../../models/course.model';
import { Trainer } from '../../models/trainer.model';
import { BatchService } from '../../services/batch.service';
import { CourseService } from '../../services/course.service';
import { TrainerService } from '../../services/trainer.service';
import { errorMessage } from '../../error.util';

const dateRange: ValidatorFn = (g: AbstractControl) => {
  const s = g.get('startDate')?.value;
  const e = g.get('endDate')?.value;
  return s && e && e < s ? { dateRange: true } : null;
};

@Component({
  selector: 'app-batch-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './batch-form.html',
})
export class BatchForm implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(BatchService);
  private courseService = inject(CourseService);
  private trainerService = inject(TrainerService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id: number | null = null;
  serverError = signal('');
  courses = signal<Course[]>([]);
  trainers = signal<Trainer[]>([]);

  form = this.fb.nonNullable.group({
    batchCode: ['', [Validators.required, Validators.maxLength(20)]],
    courseId: this.fb.control<number | null>(null, Validators.required),
    trainerId: this.fb.control<number | null>(null, Validators.required),
    startDate: ['', [Validators.required]],
    endDate: ['', [Validators.required]],
    mode: ['Classroom', [Validators.required]],
    capacity: [10, [Validators.required, Validators.min(1)]],
    status: ['Scheduled', [Validators.required]],
  }, { validators: dateRange });

  ngOnInit() {
    this.courseService.getAll().subscribe(c => this.courses.set(c));
    this.trainerService.getAll().subscribe(t => this.trainers.set(t));

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.service.get(this.id).subscribe({
        next: b => this.form.patchValue({
          batchCode: b.batchCode,
          courseId: b.course.courseId,
          trainerId: b.trainer.trainerId,
          startDate: b.startDate,
          endDate: b.endDate,
          mode: b.mode,
          capacity: b.capacity,
          status: b.status,
        }),
        error: (e: HttpErrorResponse) => this.serverError.set(errorMessage(e)),
      });
    }
  }

  invalid(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && c.touched;
  }

  message(name: string): string {
    const e = this.form.get(name)?.errors;
    if (!e) return '';
    if (e['required']) return 'This field is required';
    if (e['maxlength']) return `Maximum ${e['maxlength'].requiredLength} characters`;
    if (e['min']) return `Minimum value is ${e['min'].min}`;
    return 'Invalid value';
  }

  save() {
    this.serverError.set('');
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    const body: BatchRequest = {
      batchCode: v.batchCode,
      course: { courseId: v.courseId! },
      trainer: { trainerId: v.trainerId! },
      startDate: v.startDate,
      endDate: v.endDate,
      mode: v.mode,
      capacity: v.capacity,
      status: v.status,
    };
    const request = this.id ? this.service.update(this.id, body) : this.service.create(body);
    request.subscribe({
      next: () => this.router.navigate(['/batches']),
      error: (e: HttpErrorResponse) => this.serverError.set(errorMessage(e)),
    });
  }
}