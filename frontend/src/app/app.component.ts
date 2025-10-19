import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <mat-toolbar color="primary" class="app-toolbar">
      <mat-icon class="toolbar-icon">security</mat-icon>
      <span class="toolbar-title">Secure Data Store</span>
      <span class="toolbar-spacer"></span>
      <button mat-button (click)="navigateTo('/dashboard')">
        <mat-icon>dashboard</mat-icon>
        Dashboard
      </button>
      <button mat-button (click)="navigateTo('/create')">
        <mat-icon>add</mat-icon>
        Add Data
      </button>
    </mat-toolbar>
    
    <div class="app-content">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .app-toolbar {
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .toolbar-icon {
      margin-right: 8px;
    }
    
    .toolbar-title {
      font-size: 1.5em;
      font-weight: 300;
    }
    
    .toolbar-spacer {
      flex: 1 1 auto;
    }
    
    .app-content {
      min-height: calc(100vh - 64px);
      background-color: #f5f5f5;
    }
    
    button[mat-button] {
      margin-left: 8px;
    }
  `]
})
export class AppComponent {
  title = 'Secure Data Store';

  constructor(private router: Router) {}

  navigateTo(route: string) {
    this.router.navigate([route]);
  }
}