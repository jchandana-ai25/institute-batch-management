import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE } from '../api.config';
import { Course } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private http = inject(HttpClient);
  private url = `${API_BASE}/courses`;

  getAll(q?: string): Observable<Course[]> {
    let params = new HttpParams();
    if (q && q.trim()) params = params.set('q', q.trim());
    return this.http.get<Course[]>(this.url, { params });
  }
  get(id: number): Observable<Course> { return this.http.get<Course>(`${this.url}/${id}`); }
  create(c: Course): Observable<Course> { return this.http.post<Course>(this.url, c); }
  update(id: number, c: Course): Observable<Course> { return this.http.put<Course>(`${this.url}/${id}`, c); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.url}/${id}`); }
}