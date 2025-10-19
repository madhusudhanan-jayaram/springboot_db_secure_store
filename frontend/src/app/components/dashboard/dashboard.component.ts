import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SensitiveData } from '../../models/sensitive-data.model';
import { SensitiveDataService } from '../../services/sensitive-data.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  template: `
    <div class="container">
      <div class="header">
        <h1>Secure Data Dashboard</h1>
        <p>Manage your sensitive information with encryption</p>
      </div>

      <!-- Search and Filter Section -->
      <mat-card class="search-card">
        <mat-card-content>
          <div class="search-container">
            <mat-form-field class="search-field" appearance="outline">
              <mat-label>Search</mat-label>
              <input matInput 
                     placeholder="Search by title or description..." 
                     [(ngModel)]="searchKeyword"
                     (keyup.enter)="performSearch()">
              <mat-icon matSuffix>search</mat-icon>
            </mat-form-field>

            <mat-form-field class="category-filter" appearance="outline">
              <mat-label>Category</mat-label>
              <mat-select [(ngModel)]="selectedCategory" (selectionChange)="filterByCategory()">
                <mat-option value="">All Categories</mat-option>
                <mat-option *ngFor="let category of categories" [value]="category">
                  {{ category }}
                </mat-option>
              </mat-select>
            </mat-form-field>

            <button mat-raised-button color="primary" (click)="performSearch()">
              <mat-icon>search</mat-icon>
              Search
            </button>

            <button mat-raised-button (click)="clearFilters()">
              <mat-icon>clear</mat-icon>
              Clear
            </button>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- Action Buttons -->
      <div class="action-buttons">
        <button mat-fab color="primary" (click)="createNew()" class="fab-button">
          <mat-icon>add</mat-icon>
        </button>
        <button mat-raised-button color="primary" (click)="createNew()">
          <mat-icon>add</mat-icon>
          Add New Data
        </button>
        <button mat-raised-button (click)="refreshData()">
          <mat-icon>refresh</mat-icon>
          Refresh
        </button>
      </div>

      <!-- Loading Spinner -->
      <div *ngIf="loading" class="loading-spinner">
        <mat-spinner></mat-spinner>
        <p>Loading secure data...</p>
      </div>

      <!-- Data Grid -->
      <div *ngIf="!loading && sensitiveDataList.length > 0" class="data-grid">
        <mat-card *ngFor="let data of sensitiveDataList" class="data-card">
          <mat-card-header>
            <div class="card-header">
              <h3 class="card-title">{{ data.title }}</h3>
              <span *ngIf="data.category" class="card-category">{{ data.category }}</span>
            </div>
          </mat-card-header>
          
          <mat-card-content>
            <p class="card-description">{{ data.description }}</p>
            
            <div class="sensitive-info">
              <strong>Sensitive Information:</strong><br>
              <span class="sensitive-text">{{ data.sensitiveInfo }}</span>
            </div>

            <div *ngIf="data.additionalNotes" class="additional-notes">
              <strong>Additional Notes:</strong><br>
              {{ data.additionalNotes }}
            </div>

            <div class="metadata">
              <small>Created: {{ data.createdAt | date:'short' }}</small>
              <small *ngIf="data.updatedAt">| Updated: {{ data.updatedAt | date:'short' }}</small>
              <small *ngIf="data.createdBy">| By: {{ data.createdBy }}</small>
            </div>
          </mat-card-content>

          <mat-card-actions class="card-actions">
            <button mat-button color="primary" (click)="editData(data.id!)">
              <mat-icon>edit</mat-icon>
              Edit
            </button>
            <button mat-button color="warn" (click)="deleteData(data.id!, data.title)">
              <mat-icon>delete</mat-icon>
              Delete
            </button>
          </mat-card-actions>
        </mat-card>
      </div>

      <!-- Empty State -->
      <div *ngIf="!loading && sensitiveDataList.length === 0" class="empty-state">
        <mat-icon>folder_open</mat-icon>
        <h2>No sensitive data found</h2>
        <p *ngIf="searchKeyword || selectedCategory">
          Try adjusting your search criteria or <button mat-button color="primary" (click)="clearFilters()">clear filters</button>
        </p>
        <p *ngIf="!searchKeyword && !selectedCategory">
          Start by <button mat-raised-button color="primary" (click)="createNew()">adding your first secure data</button>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .search-card {
      margin-bottom: 20px;
    }

    .search-container {
      display: flex;
      gap: 16px;
      align-items: center;
      flex-wrap: wrap;
    }

    .search-field {
      flex: 1;
      min-width: 200px;
    }

    .category-filter {
      min-width: 150px;
    }

    .fab-button {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 1000;
    }

    .data-grid {
      display: grid;
      gap: 20px;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    }

    .data-card {
      transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
    }

    .data-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      width: 100%;
    }

    .card-title {
      margin: 0;
      font-size: 1.2em;
      font-weight: 500;
      color: #333;
    }

    .card-category {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 4px 12px;
      border-radius: 16px;
      font-size: 0.8em;
      font-weight: 500;
    }

    .card-description {
      color: #666;
      margin: 12px 0;
    }

    .sensitive-info {
      background-color: #f8f9fa;
      border-left: 4px solid #28a745;
      padding: 12px;
      margin: 16px 0;
      border-radius: 4px;
    }

    .sensitive-text {
      font-family: 'Courier New', monospace;
      font-weight: 500;
      color: #495057;
      word-break: break-all;
    }

    .additional-notes {
      background-color: #fff3cd;
      border-left: 4px solid #ffc107;
      padding: 12px;
      margin: 16px 0;
      border-radius: 4px;
    }

    .metadata {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 16px;
      font-size: 0.85em;
      color: #6c757d;
    }

    .card-actions {
      justify-content: flex-end;
    }

    .loading-spinner {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 60px 20px;
      gap: 16px;
    }

    .empty-state {
      text-align: center;
      padding: 80px 20px;
      color: #666;
    }

    .empty-state mat-icon {
      font-size: 72px;
      width: 72px;
      height: 72px;
      margin-bottom: 24px;
      opacity: 0.5;
    }

    .empty-state h2 {
      margin: 0 0 16px 0;
      color: #333;
    }

    /* Responsive design */
    @media (max-width: 768px) {
      .container {
        padding: 10px;
      }

      .search-container {
        flex-direction: column;
        align-items: stretch;
      }

      .data-grid {
        grid-template-columns: 1fr;
      }

      .fab-button {
        bottom: 16px;
        right: 16px;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  sensitiveDataList: SensitiveData[] = [];
  categories: string[] = [];
  loading = false;
  searchKeyword = '';
  selectedCategory = '';

  constructor(
    private sensitiveDataService: SensitiveDataService,
    private router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.loadData();
    this.loadCategories();
  }

  loadData() {
    this.loading = true;
    this.sensitiveDataService.getAllSensitiveData().subscribe({
      next: (data) => {
        this.sensitiveDataList = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading data:', error);
        this.showError('Failed to load data');
        this.loading = false;
      }
    });
  }

  loadCategories() {
    this.sensitiveDataService.getAllCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  performSearch() {
    if (this.searchKeyword.trim()) {
      this.loading = true;
      this.sensitiveDataService.searchSensitiveData(this.searchKeyword).subscribe({
        next: (data) => {
          this.sensitiveDataList = data;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error searching data:', error);
          this.showError('Failed to search data');
          this.loading = false;
        }
      });
    } else {
      this.loadData();
    }
  }

  filterByCategory() {
    if (this.selectedCategory) {
      this.loading = true;
      this.sensitiveDataService.getSensitiveDataByCategory(this.selectedCategory).subscribe({
        next: (data) => {
          this.sensitiveDataList = data;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error filtering by category:', error);
          this.showError('Failed to filter data');
          this.loading = false;
        }
      });
    } else {
      this.loadData();
    }
  }

  clearFilters() {
    this.searchKeyword = '';
    this.selectedCategory = '';
    this.loadData();
  }

  refreshData() {
    this.clearFilters();
    this.loadCategories();
  }

  createNew() {
    this.router.navigate(['/create']);
  }

  editData(id: number) {
    this.router.navigate(['/edit', id]);
  }

  deleteData(id: number, title: string) {
    if (confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
      this.sensitiveDataService.deleteSensitiveData(id).subscribe({
        next: () => {
          this.showSuccess('Data deleted successfully');
          this.loadData();
          this.loadCategories();
        },
        error: (error) => {
          console.error('Error deleting data:', error);
          this.showError('Failed to delete data');
        }
      });
    }
  }

  private showSuccess(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  private showError(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      panelClass: ['error-snackbar']
    });
  }
}