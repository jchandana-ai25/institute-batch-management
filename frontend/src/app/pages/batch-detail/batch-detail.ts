import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Batch, BatchSummary } from '../../models/batch.model';
import { BatchService } from '../../services/batch.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-batch-detail',
  imports: [RouterLink],
  templateUrl: './batch-detail.html',
})
export class BatchDetail implements OnInit {
  private service = inject(BatchService);
  private route = inject(ActivatedRoute);

  batch = signal<Batch | null>(null);
  summary = signal<BatchSummary | null>(null);
  roster = signal<any[]>([]);
  error = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const fail = (e: HttpErrorResponse) => this.error.set(errorMessage(e));
    this.service.get(id).subscribe({ next: b => this.batch.set(b), error: fail });
    this.service.getSummary(id).subscribe({ next: s => this.summary.set(s), error: fail });
    this.service.getRoster(id).subscribe({ next: r => this.roster.set(r), error: fail });
  }
}