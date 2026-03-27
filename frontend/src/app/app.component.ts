import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { BreakpointObserver } from '@angular/cdk/layout';

import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatSidenavModule,
    MatListModule
  ],
  template: `
    <div class="app-container">
      <mat-toolbar color="primary" class="app-header">
        <button 
          mat-icon-button 
          (click)="drawer.toggle()" 
          *ngIf="authService.isAuthenticated()">
          <mat-icon>menu</mat-icon>
        </button>
        
        <span class="app-title">Pharmacy Migration</span>
        
        <span class="spacer"></span>
        
        <div *ngIf="authService.isAuthenticated()" class="user-menu">
          <button mat-button [matMenuTriggerFor]="userMenu">
            <mat-icon>account_circle</mat-icon>
            {{ authService.getCurrentUser()?.firstName }} {{ authService.getCurrentUser()?.lastName }}
          </button>
          <mat-menu #userMenu="matMenu">
            <button mat-menu-item (click)="logout()">
              <mat-icon>logout</mat-icon>
              <span>Logout</span>
            </button>
          </mat-menu>
        </div>
      </mat-toolbar>

      <mat-sidenav-container class="app-sidenav-container">
        <mat-sidenav 
          #drawer 
          class="app-sidenav" 
          fixedInViewport 
          [attr.role]="isHandset ? 'dialog' : 'navigation'"
          [mode]="isHandset ? 'over' : 'side'"
          [opened]="!isHandset && authService.isAuthenticated()">
          
          <mat-nav-list *ngIf="authService.isAuthenticated()">
            <a mat-list-item routerLink="/dashboard" routerLinkActive="active">
              <mat-icon matListItemIcon>dashboard</mat-icon>
              <span matListItemTitle>Dashboard</span>
            </a>
            
            <a mat-list-item routerLink="/pharmacies" routerLinkActive="active">
              <mat-icon matListItemIcon>local_pharmacy</mat-icon>
              <span matListItemTitle>Pharmacies</span>
            </a>
            
            <a mat-list-item routerLink="/migration" routerLinkActive="active">
              <mat-icon matListItemIcon>sync</mat-icon>
              <span matListItemTitle>Migration</span>
            </a>
            
            <mat-divider></mat-divider>
            
            <a mat-list-item routerLink="/migration/logs" routerLinkActive="active">
              <mat-icon matListItemIcon>history</mat-icon>
              <span matListItemTitle>Migration Logs</span>
            </a>
          </mat-nav-list>
        </mat-sidenav>

        <mat-sidenav-content class="app-content">
          <div class="content-wrapper" [class.has-sidenav]="!isHandset && authService.isAuthenticated()">
            <router-outlet></router-outlet>
          </div>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>
  `,
  styles: [`
    .app-container {
      height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .app-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
    }

    .app-title {
      font-size: 1.25rem;
      font-weight: 500;
    }

    .spacer {
      flex: 1 1 auto;
    }

    .user-menu {
      display: flex;
      align-items: center;
    }

    .app-sidenav-container {
      flex: 1;
      margin-top: 64px;
    }

    .app-sidenav {
      width: 240px;
    }

    .app-content {
      height: 100%;
    }

    .content-wrapper {
      padding: 16px;
      min-height: calc(100vh - 64px);
    }

    .content-wrapper.has-sidenav {
      margin-left: 0;
    }

    mat-nav-list a.active {
      background-color: rgba(0, 0, 0, 0.04);
    }

    @media (max-width: 768px) {
      .content-wrapper {
        padding: 8px;
      }
    }
  `]
})
export class AppComponent implements OnInit {
  private breakpointObserver = inject(BreakpointObserver);
  protected authService = inject(AuthService);
  private router = inject(Router);

  isHandset = false;

  ngOnInit(): void {
    this.breakpointObserver.observe(['(max-width: 768px)'])
      .subscribe(result => {
        this.isHandset = result.matches;
      });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}