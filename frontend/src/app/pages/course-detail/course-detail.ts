import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { errorMessage } from '../../error.util';

@Component({
  selector: 'app-course-detail',
  imports: [RouterLink],
  templateUrl: './course-detail.html',
})
export class CourseDetail implements OnInit {
  private service = inject(CourseService);
  private route = inject(ActivatedRoute);

  course = signal<Course | null>(null);
  error = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.get(id).subscribe({
      next: c => this.course.set(c),
      error: (e: HttpErrorResponse) => this.error.set(errorMessage(e)),
    });
  }
}