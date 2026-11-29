import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Student } from '../../models/student.model';
import { Batch } from '../../models/batch.model';
import { EnrolmentRequest } from '../../models/enrolment.model';
import { EnrolmentService } from '../../services/enrolment.service';
import { StudentService } from '../../services/student.service';
import { BatchService } from '../../services/batch.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-enrolment-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './enrolment-form.html',
})
export class EnrolmentForm implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(EnrolmentService);
  private studentService = inject(StudentService);
  private batchService = inject(BatchService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id: number | null = null;
  serverError = signal('');
  students = signal<Student[]>([]);
  batches = signal<Batch[]>([]);

  form = this.fb.nonNullable.group({
    studentId: this.fb.control<number | null>(null, Validators.required),
    batchId: this.fb.control<number | null>(null, Validators.required),
    enrolmentDate: [new Date().toISOString().slice(0, 10), [Validators.required]],
    status: ['Enrolled', [Validators.required]],
    attendancePercentage: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
    remarks: ['', [Validators.maxLength(255)]],
  });

  ngOnInit() {
    this.studentService.getAll().subscribe(s => this.students.set(s));
    this.batchService.getAll().subscribe(b => this.batches.set(b));

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.service.get(this.id).subscribe({
        next: e => {
          this.form.patchValue({
            studentId: e.student.studentId,
            batchId: e.batch.batchId,
            enrolmentDate: e.enrolmentDate,
            status: e.status,
            attendancePercentage: e.attendancePercentage,
            remarks: e.remarks ?? '',
          });
          // student and batch cannot change on an existing enrolment
          this.form.controls.studentId.disable();
          this.form.controls.batchId.disable();
        },
        error: (err: HttpErrorResponse) => this.serverError.set(errorMessage(err)),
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
    if (e['min']) return `Minimum value is ${e['min'].min}`;
    if (e['max']) return `Maximum value is ${e['max'].max}`;
    if (e['maxlength']) return `Maximum ${e['maxlength'].requiredLength} characters`;
    return 'Invalid value';
  }

  save() {
    this.serverError.set('');
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    const body: EnrolmentRequest = {
      student: { studentId: v.studentId! },
      batch: { batchId: v.batchId! },
      enrolmentDate: v.enrolmentDate,
      status: v.status,
      attendancePercentage: v.attendancePercentage,
      remarks: v.remarks.trim() || null,
    };
    const request = this.id ? this.service.update(this.id, body) : this.service.create(body);
    request.subscribe({
      next: () => this.router.navigate(['/enrolments']),
      error: (e: HttpErrorResponse) => this.serverError.set(errorMessage(e)),
    });
  }
}