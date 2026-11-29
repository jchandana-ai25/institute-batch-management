import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE } from '../api.config';
import { Enrolment, EnrolmentRequest } from '../models/enrolment.model';

@Injectable({ providedIn: 'root' })
export class EnrolmentService {
  private http = inject(HttpClient);
  private url = `${API_BASE}/enrolments`;

  getAll(): Observable<Enrolment[]> { return this.http.get<Enrolment[]>(this.url); }
  get(id: number): Observable<Enrolment> { return this.http.get<Enrolment>(`${this.url}/${id}`); }
  create(e: EnrolmentRequest): Observable<Enrolment> { return this.http.post<Enrolment>(this.url, e); }
  update(id: number, e: EnrolmentRequest): Observable<Enrolment> { return this.http.put<Enrolment>(`${this.url}/${id}`, e); }
  withdraw(id: number): Observable<void> { return this.http.delete<void>(`${this.url}/${id}`); }
}