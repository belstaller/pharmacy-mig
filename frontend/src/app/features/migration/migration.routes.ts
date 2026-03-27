import { Routes } from '@angular/router';

export const migrationRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./migration/migration.component').then(m => m.MigrationComponent)
  },
  {
    path: 'logs',
    loadComponent: () => import('./migration-logs/migration-logs.component').then(m => m.MigrationLogsComponent)
  }
];