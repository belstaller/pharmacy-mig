import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';

import { PharmacyService, Pharmacy } from '../../../core/services/pharmacy.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-pharmacy-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatChipsModule
  ],
  template: `
    <div class="pharmacy-list-container">
      <div class="header">
        <h1>Pharmacies</h1>
        <button 
          mat-raised-button 
          color="primary" 
          routerLink="/pharmacies/create"
          *ngIf="canManagePharmacies">
          <mat-icon>add</mat-icon>
          Add Pharmacy
        </button>
      </div>

      <mat-card>
        <mat-card-content>
          <div *ngIf="isLoading" class="loading-container">
            <mat-spinner></mat-spinner>
          </div>

          <div *ngIf="!isLoading && pharmacies.length === 0" class="empty-state">
            <mat-icon class="empty-icon">local_pharmacy</mat-icon>
            <h3>No pharmacies found</h3>
            <p>Get started by adding your first pharmacy.</p>
            <button 
              mat-raised-button 
              color="primary" 
              routerLink="/pharmacies/create"
              *ngIf="canManagePharmacies">
              <mat-icon>add</mat-icon>
              Add Pharmacy
            </button>
          </div>

          <table mat-table [dataSource]="pharmacies" *ngIf="!isLoading && pharmacies.length > 0">
            <!-- Name Column -->
            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef>Name</th>
              <td mat-cell *matCellDef="let pharmacy">
                <a [routerLink]="['/pharmacies', pharmacy.id]" class="pharmacy-link">
                  {{ pharmacy.name }}
                </a>
              </td>
            </ng-container>

            <!-- Address Column -->
            <ng-container matColumnDef="address">
              <th mat-header-cell *matHeaderCellDef>Address</th>
              <td mat-cell *matCellDef="let pharmacy">{{ pharmacy.address }}</td>
            </ng-container>

            <!-- Phone Column -->
            <ng-container matColumnDef="phone">
              <th mat-header-cell *matHeaderCellDef>Phone</th>
              <td mat-cell *matCellDef="let pharmacy">{{ pharmacy.phone }}</td>
            </ng-container>

            <!-- Status Column -->
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let pharmacy">
                <mat-chip 
                  [class]="'status-' + pharmacy.status"
                  class="status-chip">
                  {{ pharmacy.status | titlecase }}
                </mat-chip>
              </td>
            </ng-container>

            <!-- Actions Column -->
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let pharmacy">
                <button 
                  mat-icon-button 
                  [routerLink]="['/pharmacies', pharmacy.id]"
                  matTooltip="View Details">
                  <mat-icon>visibility</mat-icon>
                </button>
                <button 
                  mat-icon-button 
                  [routerLink]="['/pharmacies', pharmacy.id, 'edit']"
                  *ngIf="canManagePharmacies"
                  matTooltip="Edit">
                  <mat-icon>edit</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>

          <mat-paginator
            *ngIf="!isLoading && totalCount > 0"
            [length]="totalCount"
            [pageSize]="pageSize"
            [pageSizeOptions]="[10, 25, 50]"
            [pageIndex]="currentPage - 1"
            (page)="onPageChange($event)"
            showFirstLastButtons>
          </mat-paginator>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .pharmacy-list-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 24px;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .header h1 {
      margin: 0;
      color: #333;
    }

    .loading-container {
      display: flex;
      justify-content: center;
      padding: 48px 0;
    }

    .empty-state {
      text-align: center;
      padding: 48px 24px;
    }

    .empty-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #ccc;
      margin-bottom: 16px;
    }

    .empty-state h3 {
      margin: 0 0 8px 0;
      color: #666;
    }

    .empty-state p {
      margin: 0 0 24px 0;
      color: #999;
    }

    .pharmacy-link {
      color: #3f51b5;
      text-decoration: none;
      font-weight: 500;
    }

    .pharmacy-link:hover {
      text-decoration: underline;
    }

    .status-chip {
      font-size: 11px;
      min-height: 20px;
    }

    .status-chip.status-active {
      background-color: #e8f5e8;
      color: #2e7d32;
    }

    .status-chip.status-inactive {
      background-color: #ffebee;
      color: #c62828;
    }

    .status-chip.status-pending {
      background-color: #fff3e0;
      color: #f57c00;
    }

    table {
      width: 100%;
    }

    .mat-column-name {
      width: 25%;
    }

    .mat-column-address {
      width: 35%;
    }

    .mat-column-phone {
      width: 15%;
    }

    .mat-column-status {
      width: 10%;
    }

    .mat-column-actions {
      width: 15%;
      text-align: center;
    }

    @media (max-width: 768px) {
      .pharmacy-list-container {
        padding: 16px;
      }

      .header {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }

      .mat-column-address,
      .mat-column-phone {
        display: none;
      }

      .mat-column-name {
        width: 50%;
      }

      .mat-column-status {
        width: 25%;
      }

      .mat-column-actions {
        width: 25%;
      }
    }
  `]
})
export class PharmacyListComponent implements OnInit {
  private pharmacyService = inject(PharmacyService);
  private authService = inject(AuthService);

  pharmacies: Pharmacy[] = [];
  isLoading = true;
  totalCount = 0;
  currentPage = 1;
  pageSize = 10;

  displayedColumns: string[] = ['name', 'address', 'phone', 'status', 'actions'];

  get canManagePharmacies(): boolean {
    return this.authService.hasAnyRole(['admin', 'pharmacist']);
  }

  ngOnInit(): void {
    // Adjust columns for mobile
    if (window.innerWidth <= 768) {
      this.displayedColumns = ['name', 'status', 'actions'];
    }
    
    this.loadPharmacies();
  }

  loadPharmacies(): void {
    this.isLoading = true;
    
    this.pharmacyService.getPharmacies({
      page: this.currentPage,
      limit: this.pageSize
    }).subscribe({
      next: (response) => {
        this.pharmacies = response.data.pharmacies;
        this.totalCount = response.data.pagination.total;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.loadPharmacies();
  }
}