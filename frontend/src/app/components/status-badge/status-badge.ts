import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  templateUrl: './status-badge.html',
})
export class StatusBadge {
  status = input.required<string>();

  cls = computed(() => {
    switch (this.status()) {
      case 'Active':
      case 'Enrolled':
      case 'Running': return 'bg-success';
      case 'Scheduled': return 'bg-primary';
      case 'Waitlisted': return 'bg-warning text-dark';
      case 'Completed': return 'bg-info text-dark';
      case 'Cancelled': return 'bg-danger';
      case 'Inactive':
      case 'Withdrawn': return 'bg-secondary';
      default: return 'bg-light text-dark';
    }
  });
}