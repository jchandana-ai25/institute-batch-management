import { HttpErrorResponse } from '@angular/common/http';

export function errorMessage(e: HttpErrorResponse): string {
  if (e.status === 0) return 'Cannot reach the server. Is the backend running?';
  const body = e.error;
  if (body?.fields) return Object.values(body.fields).join(', ');
  return body?.error ?? 'Request failed';
}