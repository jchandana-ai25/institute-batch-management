import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Trainer } from '../../models/trainer.model';
import { TrainerService } from '../../services/trainer.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-trainer-list',
  imports: [RouterLink, FormsModule],
  templateUrl: './trainer-list.html',
})
export class TrainerList implements OnInit {
  private service = inject(TrainerService);

  trainers = signal<Trainer[]>([]);
  loading = signal(false);
  error = signal('');
  query = '';

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.error.set('');
    this.service.getAll(this.query).subscribe({
      next: data => { this.trainers.set(data); this.loading.set(false); },
      error: (e: HttpErrorResponse) => { this.error.set(errorMessage(e)); this.loading.set(false); },
    });
  }

  remove(t: Trainer) {
    if (!confirm(`Delete trainer ${t.fullName}?`)) return;
    this.service.delete(t.trainerId!).subscribe({
      next: () => this.load(),
      error: (e: HttpErrorResponse) => this.error.set(errorMessage(e)),
    });
  }
}