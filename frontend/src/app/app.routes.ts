import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
  { path: 'create', loadComponent: () => import('./components/sensitive-data-form/sensitive-data-form.component').then(m => m.SensitiveDataFormComponent) },
  { path: 'edit/:id', loadComponent: () => import('./components/sensitive-data-form/sensitive-data-form.component').then(m => m.SensitiveDataFormComponent) },
  { path: '**', redirectTo: '/dashboard' }
];