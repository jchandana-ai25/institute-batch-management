import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Trainer } from '../../models/trainer.model';
import { TrainerService } from '../../services/trainer.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-trainer-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './trainer-form.html',
})
export class TrainerForm implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(TrainerService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id: number | null = null;
  serverError = signal('');

  form = this.fb.nonNullable.group({
    trainerCode: ['', [Validators.required, Validators.maxLength(20)]],
    fullName: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
    phone: ['', [Validators.pattern(/^[0-9]{10}$/)]],
    expertise: ['', [Validators.maxLength(100)]],
    active: [true],
  });

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.service.get(this.id).subscribe({
        next: t => this.form.patchValue({ ...t, phone: t.phone ?? '' }),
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
    const value: Trainer = { ...v, phone: v.phone.trim() || null };
    const request = this.id ? this.service.update(this.id, value) : this.service.create(value);
    request.subscribe({
      next: () => this.router.navigate(['/trainers']),
      error: (e: HttpErrorResponse) => this.serverError.set(errorMessage(e)),
    });
  }
}