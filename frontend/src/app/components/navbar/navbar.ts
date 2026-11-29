import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
})
export class Navbar {
  links = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/courses', label: 'Courses' },
    { path: '/trainers', label: 'Trainers' },
    { path: '/students', label: 'Students' },
    { path: '/batches', label: 'Batches' },
    { path: '/enrolments', label: 'Enrolments' },
  ];
}