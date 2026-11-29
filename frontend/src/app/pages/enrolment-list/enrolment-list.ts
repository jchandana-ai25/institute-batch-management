import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Enrolment } from '../../models/enrolment.model';
import { EnrolmentService } from '../../services/enrolment.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-enrolment-list',
  imports: [RouterLink],
  templateUrl: './enrolment-list.html',
})
export class EnrolmentList implements OnInit {
  private service = inject(EnrolmentService);

  enrolments = signal<Enrolment[]>([]);
  loading = signal(false);
  error = signal('');
  message = signal('');

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.service.getAll().subscribe({
      next: data => { this.enrolments.set(data); this.loading.set(false); },
      error: (e: HttpErrorResponse) => { this.error.set(errorMessage(e)); this.loading.set(false); },
    });
  }

  badge(status: string): string {
    switch (status) {
      case 'Enrolled': return 'bg-success';
      case 'Waitlisted': return 'bg-warning text-dark';
      case 'Completed': return 'bg-primary';
      default: return 'bg-secondary';
    }
  }

  isOpen(e: Enrolment): boolean {
    return e.status === 'Enrolled' || e.status === 'Waitlisted';
  }

  withdraw(e: Enrolment) {
    if (!confirm(`Withdraw ${e.student.fullName} from ${e.batch.batchCode}?`)) return;
    this.error.set('');
    this.message.set('');
    this.service.withdraw(e.enrolmentId!).subscribe({
      next: () => { this.message.set('Enrolment withdrawn'); this.load(); },
      error: (err: HttpErrorResponse) => this.error.set(errorMessage(err)),
    });
  }
}