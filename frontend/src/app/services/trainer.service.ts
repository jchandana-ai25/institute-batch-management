import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE } from '../api.config';
import { Trainer } from '../models/trainer.model';

@Injectable({ providedIn: 'root' })
export class TrainerService {
  private http = inject(HttpClient);
  private url = `${API_BASE}/trainers`;

  getAll(q?: string): Observable<Trainer[]> {
    let params = new HttpParams();
    if (q && q.trim()) params = params.set('q', q.trim());
    return this.http.get<Trainer[]>(this.url, { params });
  }
  get(id: number): Observable<Trainer> { return this.http.get<Trainer>(`${this.url}/${id}`); }
  create(t: Trainer): Observable<Trainer> { return this.http.post<Trainer>(this.url, t); }
  update(id: number, t: Trainer): Observable<Trainer> { return this.http.put<Trainer>(`${this.url}/${id}`, t); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.url}/${id}`); }
}