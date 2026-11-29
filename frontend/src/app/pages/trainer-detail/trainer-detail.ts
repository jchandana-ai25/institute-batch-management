import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Trainer } from '../../models/trainer.model';
import { TrainerService } from '../../services/trainer.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-trainer-detail',
  imports: [RouterLink],
  templateUrl: './trainer-detail.html',
})
export class TrainerDetail implements OnInit {
  private service = inject(TrainerService);
  private route = inject(ActivatedRoute);

  trainer = signal<Trainer | null>(null);
  error = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.get(id).subscribe({
      next: t => this.trainer.set(t),
      error: (e: HttpErrorResponse) => this.error.set(errorMessage(e)),
    });
  }
}