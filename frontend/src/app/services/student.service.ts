import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE } from '../api.config';
import { Student } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  private url = `${API_BASE}/students`;

  getAll(q?: string): Observable<Student[]> {
    let params = new HttpParams();
    if (q && q.trim()) params = params.set('q', q.trim());
    return this.http.get<Student[]>(this.url, { params });
  }
  get(id: number): Observable<Student> { return this.http.get<Student>(`${this.url}/${id}`); }
  create(s: Student): Observable<Student> { return this.http.post<Student>(this.url, s); }
  update(id: number, s: Student): Observable<Student> { return this.http.put<Student>(`${this.url}/${id}`, s); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.url}/${id}`); }
}