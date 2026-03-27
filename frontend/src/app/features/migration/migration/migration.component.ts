import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-migration',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <div class="container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Data Migration</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <p>Migration component - To be implemented</p>
        </mat-card-content>
      </mat-card>
    </div>
  `
})
export class MigrationComponent {}