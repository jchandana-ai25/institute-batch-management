import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-course-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './course-form.html',
})
export class CourseForm implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(CourseService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id: number | null = null;
  serverError = signal('');

  form = this.fb.nonNullable.group({
    courseCode: ['', [Validators.required, Validators.maxLength(20)]],
    title: ['', [Validators.required, Validators.maxLength(100)]],
    category: ['', [Validators.maxLength(50)]],
    durationHours: [1, [Validators.required, Validators.min(1)]],
    fee: [0, [Validators.required, Validators.min(0)]],
    description: ['', [Validators.maxLength(500)]],
    active: [true],
  });

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.service.get(this.id).subscribe({
        next: c => this.form.patchValue(c),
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
    const value = this.form.getRawValue() as Course;
    const request = this.id ? this.service.update(this.id, value) : this.service.create(value);
    request.subscribe({
      next: () => this.router.navigate(['/courses']),
      error: (e: HttpErrorResponse) => this.serverError.set(errorMessage(e)),
    });
  }
}