import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './student-form.html',
})
export class StudentForm implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(StudentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id: number | null = null;
  serverError = signal('');

  form = this.fb.nonNullable.group({
    studentCode: ['', [Validators.required, Validators.maxLength(20)]],
    fullName: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
    phone: ['', [Validators.pattern(/^[0-9]{10}$/)]],
    qualification: ['', [Validators.maxLength(100)]],
    registrationDate: [new Date().toISOString().slice(0, 10), [Validators.required]],
    status: ['Active', [Validators.required]],
  });

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.service.get(this.id).subscribe({
        next: s => this.form.patchValue({ ...s, phone: s.phone ?? '' }),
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
    if (e['email']) return 'Enter a valid email address';
    if (e['pattern']) return 'Must be exactly 10 digits';
    if (e['maxlength']) return `Maximum ${e['maxlength'].requiredLength} characters`;
    return 'Invalid value';
  }

  save() {
    this.serverError.set('');
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    const value: Student = { ...v, phone: v.phone.trim() || null };
    const request = this.id ? this.service.update(this.id, value) : this.service.create(value);
    request.subscribe({
      next: () => this.router.navigate(['/students']),
      error: (e: HttpErrorResponse) => this.serverError.set(errorMessage(e)),
    });
  }
}