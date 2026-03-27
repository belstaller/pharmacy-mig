import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="not-found-container">
      <mat-card class="not-found-card">
        <mat-card-content>
          <div class="not-found-content">
            <mat-icon class="not-found-icon">error_outline</mat-icon>
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>The page you're looking for doesn't exist or has been moved.</p>
            <button mat-raised-button color="primary" routerLink="/dashboard">
              <mat-icon>home</mat-icon>
              Go to Dashboard
            </button>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .not-found-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
      background: #f5f5f5;
    }

    .not-found-card {
      max-width: 400px;
      width: 100%;
    }

    .not-found-content {
      text-align: center;
      padding: 40px 20px;
    }

    .not-found-icon {
      font-size: 72px;
      width: 72px;
      height: 72px;
      color: #ff5722;
      margin-bottom: 20px;
    }

    h1 {
      font-size: 72px;
      margin: 0;
      color: #333;
      font-weight: 300;
    }

    h2 {
      font-size: 24px;
      margin: 0 0 16px 0;
      color: #666;
      font-weight: 400;
    }

    p {
      margin: 0 0 32px 0;
      color: #999;
      line-height: 1.5;
    }
  `]
})
export class NotFoundComponent {}