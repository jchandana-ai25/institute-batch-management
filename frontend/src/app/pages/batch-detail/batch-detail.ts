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

    downloadRoster() {
    // Quote every value; escape a leading = + - @ so Excel doesn't run it as a formula.
    const cell = (v: unknown) =>
      `"${String(v ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
    const rows = [
      ['Student', 'Email', 'Enrolled on', 'Status', 'Attendance %'],
      ...this.roster().map(e => [e.student.fullName, e.student.email, e.enrolmentDate,
                                 e.status, e.attendancePercentage]),
    ];
    const csv = rows.map(r => r.map(cell).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${this.batch()!.batchCode}-roster.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const fail = (e: HttpErrorResponse) => this.error.set(errorMessage(e));
    this.service.get(id).subscribe({ next: b => this.batch.set(b), error: fail });
    this.service.getSummary(id).subscribe({ next: s => this.summary.set(s), error: fail });
    this.service.getRoster(id).subscribe({ next: r => this.roster.set(r), error: fail });
  }
}