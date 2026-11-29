import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-student-detail',
  imports: [RouterLink],
  templateUrl: './student-detail.html',
})
export class StudentDetail implements OnInit {
  private service = inject(StudentService);
  private route = inject(ActivatedRoute);

  student = signal<Student | null>(null);
  error = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.get(id).subscribe({
      next: s => this.student.set(s),
      error: (e: HttpErrorResponse) => this.error.set(errorMessage(e)),
    });
  }
}