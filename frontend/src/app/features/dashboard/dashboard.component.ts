import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    RouterModule
  ],
  template: `
    <div class="dashboard-container">
      <div class="dashboard-header">
        <h1>Welcome to Pharmacy Migration Dashboard</h1>
        <p>Hello {{ currentUser?.firstName }}! Manage your pharmacy data migration from here.</p>
      </div>

      <div class="dashboard-grid">
        <!-- Pharmacies Card -->
        <mat-card class="dashboard-card">
          <mat-card-header>
            <div mat-card-avatar class="card-avatar pharmacies">
              <mat-icon>local_pharmacy</mat-icon>
            </div>
            <mat-card-title>Pharmacies</mat-card-title>
            <mat-card-subtitle>Manage pharmacy information</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <p>View, add, and manage pharmacy locations and their details.</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-raised-button color="primary" routerLink="/pharmacies">
              Manage Pharmacies
            </button>
          </mat-card-actions>
        </mat-card>

        <!-- Migration Card -->
        <mat-card class="dashboard-card">
          <mat-card-header>
            <div mat-card-avatar class="card-avatar migration">
              <mat-icon>sync</mat-icon>
            </div>
            <mat-card-title>Data Migration</mat-card-title>
            <mat-card-subtitle>Migrate pharmacy data</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <p>Start and monitor data migration processes for your pharmacies.</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-raised-button color="primary" routerLink="/migration">
              Start Migration
            </button>
          </mat-card-actions>
        </mat-card>

        <!-- Migration Logs Card -->
        <mat-card class="dashboard-card">
          <mat-card-header>
            <div mat-card-avatar class="card-avatar logs">
              <mat-icon>history</mat-icon>
            </div>
            <mat-card-title>Migration Logs</mat-card-title>
            <mat-card-subtitle>View migration history</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <p>Track the progress and history of all migration operations.</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-raised-button color="primary" routerLink="/migration/logs">
              View Logs
            </button>
          </mat-card-actions>
        </mat-card>

        <!-- Statistics Card -->
        <mat-card class="dashboard-card">
          <mat-card-header>
            <div mat-card-avatar class="card-avatar stats">
              <mat-icon>analytics</mat-icon>
            </div>
            <mat-card-title>Statistics</mat-card-title>
            <mat-card-subtitle>Migration statistics</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="stats-grid">
              <div class="stat-item">
                <span class="stat-number">12</span>
                <span class="stat-label">Total Pharmacies</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">8</span>
                <span class="stat-label">Completed Migrations</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">2</span>
                <span class="stat-label">In Progress</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">98.5%</span>
                <span class="stat-label">Success Rate</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Recent Activity -->
      <mat-card class="recent-activity-card">
        <mat-card-header>
          <mat-card-title>Recent Activity</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="activity-list">
            <div class="activity-item">
              <mat-icon class="activity-icon success">check_circle</mat-icon>
              <div class="activity-content">
                <p><strong>Central Pharmacy</strong> migration completed successfully</p>
                <span class="activity-time">2 hours ago</span>
              </div>
            </div>
            <div class="activity-item">
              <mat-icon class="activity-icon info">sync</mat-icon>
              <div class="activity-content">
                <p><strong>Westside Pharmacy</strong> migration in progress</p>
                <span class="activity-time">4 hours ago</span>
              </div>
            </div>
            <div class="activity-item">
              <mat-icon class="activity-icon success">add_circle</mat-icon>
              <div class="activity-content">
                <p>New pharmacy <strong>Downtown Pharmacy</strong> added</p>
                <span class="activity-time">1 day ago</span>
              </div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .dashboard-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 24px;
    }

    .dashboard-header {
      margin-bottom: 32px;
    }

    .dashboard-header h1 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .dashboard-header p {
      margin: 0;
      color: #666;
      font-size: 16px;
    }

    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 24px;
      margin-bottom: 32px;
    }

    .dashboard-card {
      height: 280px;
      display: flex;
      flex-direction: column;
    }

    .dashboard-card mat-card-content {
      flex-grow: 1;
    }

    .card-avatar {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      color: white;
    }

    .card-avatar.pharmacies {
      background-color: #4caf50;
    }

    .card-avatar.migration {
      background-color: #2196f3;
    }

    .card-avatar.logs {
      background-color: #ff9800;
    }

    .card-avatar.stats {
      background-color: #9c27b0;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .stat-item {
      text-align: center;
    }

    .stat-number {
      display: block;
      font-size: 24px;
      font-weight: bold;
      color: #3f51b5;
    }

    .stat-label {
      font-size: 12px;
      color: #666;
      text-transform: uppercase;
    }

    .recent-activity-card {
      width: 100%;
    }

    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .activity-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }

    .activity-icon {
      flex-shrink: 0;
      margin-top: 2px;
    }

    .activity-icon.success {
      color: #4caf50;
    }

    .activity-icon.info {
      color: #2196f3;
    }

    .activity-content {
      flex-grow: 1;
    }

    .activity-content p {
      margin: 0 0 4px 0;
      line-height: 1.4;
    }

    .activity-time {
      font-size: 12px;
      color: #999;
    }

    @media (max-width: 768px) {
      .dashboard-container {
        padding: 16px;
      }

      .dashboard-grid {
        grid-template-columns: 1fr;
        gap: 16px;
      }

      .stats-grid {
        grid-template-columns: 1fr;
        gap: 12px;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  protected authService = inject(AuthService);
  currentUser = this.authService.getCurrentUser();

  ngOnInit(): void {
    // In a real app, you would load dashboard data here
  }
}