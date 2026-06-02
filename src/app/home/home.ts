import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

interface NavItem {
  label: string;
  path: string;
  requiresAuth?: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  navItems: NavItem[] = [
    { label: 'Login', path: '/login' },
    { label: 'Register', path: '/register' },
    { label: 'Dashboard', path: '/dashboard', requiresAuth: true },
    { label: 'Employees', path: '/dashboard/employee-list', requiresAuth: true },
  ];

  constructor(private router: Router) {}

  get isLoggedIn(): boolean {
    return localStorage.getItem('loggedIn') === 'true';
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  handleNav(item: NavItem, event: Event): void {
    if (item.requiresAuth && !this.isLoggedIn) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.router.navigate([item.path]);
  }

  logout(): void {
    localStorage.setItem('loggedIn', 'false');
    this.router.navigate(['/login']);
  }
}
