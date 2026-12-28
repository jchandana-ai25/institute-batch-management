import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { DashboardSummary } from '../../models/dashboard.model';
import { DashboardService } from '../../services/dashboard.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private service = inject(DashboardService);

  data = signal<DashboardSummary | null>(null);
  error = signal('');

  ngOnInit() {
    this.service.getSummary().subscribe({
      next: d => this.data.set(d),
      error: (e: HttpErrorResponse) => this.error.set(errorMessage(e)),
    });
  }
}