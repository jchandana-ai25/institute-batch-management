import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE } from '../api.config';
import { Batch, BatchRequest, BatchSummary } from '../models/batch.model';
import { Enrolment } from '../models/enrolment.model';

@Injectable({ providedIn: 'root' })
export class BatchService {
  private http = inject(HttpClient);
  private url = `${API_BASE}/batches`;

  getAll(q?: string): Observable<Batch[]> {
    let params = new HttpParams();
    if (q && q.trim()) params = params.set('q', q.trim());
    return this.http.get<Batch[]>(this.url, { params });
  }
  get(id: number): Observable<Batch> { return this.http.get<Batch>(`${this.url}/${id}`); }
  create(b: BatchRequest): Observable<Batch> { return this.http.post<Batch>(this.url, b); }
  update(id: number, b: BatchRequest): Observable<Batch> { return this.http.put<Batch>(`${this.url}/${id}`, b); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.url}/${id}`); }

  getRoster(id: number): Observable<Enrolment[]> { return this.http.get<Enrolment[]>(`${this.url}/${id}/roster`); }
  getSummary(id: number): Observable<BatchSummary> { return this.http.get<BatchSummary>(`${this.url}/${id}/summary`); }
}