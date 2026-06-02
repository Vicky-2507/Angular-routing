import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { Dashboard } from './dashboard/dashboard';
import { EmployeeList } from './employee-list/employee-list';
import { Home } from './home/home';
import { HomeLanding } from './home/home-landing';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    children: [
      { path: '', component: HomeLanding },
      { path: 'login', component: Login },
      { path: 'register', component: Register },
    ],
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      { path: '', redirectTo: 'employee-list', pathMatch: 'full' },
      { path: 'employee-list', component: EmployeeList },
    ],
  },
  { path: 'employee-list', redirectTo: 'dashboard/employee-list', pathMatch: 'full' },
];
