import { Injectable, signal } from '@angular/core';

export interface ConfirmState {
  title: string;
  message: string;
  confirmText: string;
}

@Injectable({ providedIn: 'root' })
export class ConfirmService {
  state = signal<ConfirmState | null>(null);
  private resolver: ((answer: boolean) => void) | null = null;

  ask(message: string, title = 'Please confirm', confirmText = 'Confirm'): Promise<boolean> {
    this.state.set({ title, message, confirmText });
    return new Promise<boolean>(resolve => (this.resolver = resolve));
  }

  answer(value: boolean) {
    this.state.set(null);
    this.resolver?.(value);
    this.resolver = null;
  }
}