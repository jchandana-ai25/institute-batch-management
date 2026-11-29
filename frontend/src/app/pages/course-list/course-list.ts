import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-course-list',
  imports: [RouterLink, FormsModule],
  templateUrl: './course-list.html',
})
export class CourseList implements OnInit {
  private service = inject(CourseService);

  courses = signal<Course[]>([]);
  loading = signal(false);
  error = signal('');
  query = '';

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.error.set('');
    this.service.getAll(this.query).subscribe({
      next: data => { this.courses.set(data); this.loading.set(false); },
      error: (e: HttpErrorResponse) => { this.error.set(errorMessage(e)); this.loading.set(false); },
    });
  }

  remove(c: Course) {
    if (!confirm(`Delete course ${c.title}?`)) return;
    this.service.delete(c.courseId!).subscribe({
      next: () => this.load(),
      error: (e: HttpErrorResponse) => this.error.set(errorMessage(e)),
    });
  }
}