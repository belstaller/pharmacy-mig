import { Routes } from '@angular/router';

export const pharmacyRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pharmacy-list/pharmacy-list.component').then(m => m.PharmacyListComponent)
  },
  {
    path: 'create',
    loadComponent: () => import('./pharmacy-form/pharmacy-form.component').then(m => m.PharmacyFormComponent)
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./pharmacy-form/pharmacy-form.component').then(m => m.PharmacyFormComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./pharmacy-detail/pharmacy-detail.component').then(m => m.PharmacyDetailComponent)
  }
];