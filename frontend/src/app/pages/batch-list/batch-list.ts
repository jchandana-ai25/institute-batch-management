import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Batch } from '../../models/batch.model';
import { BatchService } from '../../services/batch.service';
import { errorMessage } from '../../error.util';
import { computed } from '@angular/core';

@Component({
  selector: 'app-batch-list',
  imports: [RouterLink, FormsModule],
  templateUrl: './batch-list.html',
  styleUrl: './batch-list.css',
})
export class BatchList implements OnInit {
  private service = inject(BatchService);
  search = signal('');

  filtered = computed(() => {
  const text = this.search().trim().toLowerCase();
  return this.batches().filter(b =>
    b.batchCode.toLowerCase().includes(text) ||
    b.course.title.toLowerCase().includes(text)
  );
});

  batches = signal<Batch[]>([]);
  loading = signal(false);
  error = signal('');
  query = '';

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.error.set('');
    this.service.getAll(this.query).subscribe({
      next: data => { this.batches.set(data); this.loading.set(false); },
      error: (e: HttpErrorResponse) => { this.error.set(errorMessage(e)); this.loading.set(false); },
    });
  }

  badge(status: string): string {
    switch (status) {
      case 'Running': return 'bg-success';
      case 'Scheduled': return 'bg-primary';
      case 'Completed': return 'bg-secondary';
      default: return 'bg-danger';
    }
  }

  remove(b: Batch) {
    if (!confirm(`Delete batch ${b.batchCode}? A batch with enrolments is cancelled instead.`)) return;
    this.service.delete(b.batchId!).subscribe({
      next: () => this.load(),
      error: (e: HttpErrorResponse) => this.error.set(errorMessage(e)),
    });
  }
}