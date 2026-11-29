import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-student-list',
  imports: [RouterLink, FormsModule],
  templateUrl: './student-list.html',
})
export class StudentList implements OnInit {
  private service = inject(StudentService);

  students = signal<Student[]>([]);
  loading = signal(false);
  error = signal('');
  query = '';

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.error.set('');
    this.service.getAll(this.query).subscribe({
      next: data => { this.students.set(data); this.loading.set(false); },
      error: (e: HttpErrorResponse) => { this.error.set(errorMessage(e)); this.loading.set(false); },
    });
  }

  remove(s: Student) {
    if (!confirm(`Delete student ${s.fullName}?`)) return;
    this.service.delete(s.studentId!).subscribe({
      next: () => this.load(),
      error: (e: HttpErrorResponse) => this.error.set(errorMessage(e)),
    });
  }
}