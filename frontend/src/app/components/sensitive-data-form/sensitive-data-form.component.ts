import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { SensitiveData, SensitiveDataRequest } from '../../models/sensitive-data.model';
import { SensitiveDataService } from '../../services/sensitive-data.service';

@Component({
  selector: 'app-sensitive-data-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatIconModule,
    MatSnackBarModule
  ],
  template: `
    <div class="container">
      <div class="header">
        <h1>{{ isEdit ? 'Edit' : 'Add New' }} Sensitive Data</h1>
        <p>{{ isEdit ? 'Update your' : 'Securely store your' }} sensitive information</p>
      </div>

      <mat-card class="form-card">
        <mat-card-header>
          <mat-card-title>
            <mat-icon>{{ isEdit ? 'edit' : 'add_circle' }}</mat-icon>
            {{ isEdit ? 'Edit Data' : 'New Data Entry' }}
          </mat-card-title>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="dataForm" (ngSubmit)="onSubmit()" class="data-form">
            <div class="form-row">
              <mat-form-field class="full-width" appearance="outline">
                <mat-label>Title *</mat-label>
                <input matInput 
                       formControlName="title" 
                       placeholder="Enter a descriptive title">
                <mat-icon matSuffix>title</mat-icon>
                <mat-error *ngIf="dataForm.get('title')?.hasError('required')">
                  Title is required
                </mat-error>
                <mat-error *ngIf="dataForm.get('title')?.hasError('maxlength')">
                  Title cannot exceed 100 characters
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field class="full-width" appearance="outline">
                <mat-label>Description *</mat-label>
                <textarea matInput 
                          formControlName="description" 
                          placeholder="Describe what this sensitive data is for"
                          rows="3"></textarea>
                <mat-icon matSuffix>description</mat-icon>
                <mat-error *ngIf="dataForm.get('description')?.hasError('required')">
                  Description is required
                </mat-error>
                <mat-error *ngIf="dataForm.get('description')?.hasError('maxlength')">
                  Description cannot exceed 500 characters
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field class="full-width" appearance="outline">
                <mat-label>Sensitive Information *</mat-label>
                <textarea matInput 
                          formControlName="sensitiveInfo" 
                          placeholder="Enter the sensitive data (will be encrypted)"
                          rows="4"
                          class="sensitive-input"></textarea>
                <mat-icon matSuffix>security</mat-icon>
                <mat-hint>This information will be encrypted before storing in the database</mat-hint>
                <mat-error *ngIf="dataForm.get('sensitiveInfo')?.hasError('required')">
                  Sensitive information is required
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field class="full-width" appearance="outline">
                <mat-label>Additional Notes</mat-label>
                <textarea matInput 
                          formControlName="additionalNotes" 
                          placeholder="Any additional notes (optional, will be encrypted)"
                          rows="2"></textarea>
                <mat-icon matSuffix>notes</mat-icon>
                <mat-hint>Optional additional information (also encrypted)</mat-hint>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field class="category-field" appearance="outline">
                <mat-label>Category</mat-label>
                <mat-select formControlName="category">
                  <mat-option value="">Select a category</mat-option>
                  <mat-option *ngFor="let category of predefinedCategories" [value]="category">
                    {{ category }}
                  </mat-option>
                </mat-select>
                <mat-icon matSuffix>category</mat-icon>
              </mat-form-field>

              <mat-form-field class="created-by-field" appearance="outline">
                <mat-label>Created By</mat-label>
                <input matInput 
                       formControlName="createdBy" 
                       placeholder="Your name or identifier">
                <mat-icon matSuffix>person</mat-icon>
              </mat-form-field>
            </div>

            <div class="security-notice">
              <mat-icon>info</mat-icon>
              <div>
                <strong>Security Notice:</strong>
                <p>All sensitive information and additional notes are automatically encrypted using AES-256 encryption before being stored in the database. Only authorized users can decrypt and view this information.</p>
              </div>
            </div>
          </form>
        </mat-card-content>

        <mat-card-actions class="form-actions">
          <button mat-button type="button" (click)="goBack()">
            <mat-icon>arrow_back</mat-icon>
            Cancel
          </button>
          <button mat-raised-button 
                  color="primary" 
                  [disabled]="dataForm.invalid || isSubmitting"
                  (click)="onSubmit()">
            <mat-icon>{{ isEdit ? 'save' : 'add' }}</mat-icon>
            {{ isSubmitting ? 'Saving...' : (isEdit ? 'Update' : 'Create') }}
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    .form-card {
      margin-top: 20px;
    }

    .data-form {
      padding: 20px 0;
    }

    .form-row {
      display: flex;
      gap: 16px;
      margin-bottom: 20px;
    }

    .full-width {
      width: 100%;
    }

    .category-field {
      flex: 1;
    }

    .created-by-field {
      flex: 1;
    }

    .sensitive-input {
      font-family: 'Courier New', monospace;
      font-size: 0.9em;
    }

    .security-notice {
      display: flex;
      gap: 12px;
      background-color: #e3f2fd;
      border: 1px solid #bbdefb;
      border-radius: 8px;
      padding: 16px;
      margin: 24px 0;
      align-items: flex-start;
    }

    .security-notice mat-icon {
      color: #1976d2;
      margin-top: 2px;
    }

    .security-notice strong {
      color: #1565c0;
    }

    .security-notice p {
      margin: 4px 0 0 0;
      font-size: 0.9em;
      color: #424242;
      line-height: 1.4;
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      padding: 16px 24px;
      border-top: 1px solid #e0e0e0;
      background-color: #fafafa;
    }

    mat-card-title {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* Responsive design */
    @media (max-width: 768px) {
      .container {
        padding: 10px;
      }

      .form-row {
        flex-direction: column;
      }

      .form-actions {
        flex-direction: column;
      }
    }
  `]
})
export class SensitiveDataFormComponent implements OnInit {
  dataForm!: FormGroup;
  isEdit = false;
  isSubmitting = false;
  dataId?: number;

  predefinedCategories = [
    'Banking',
    'Credentials',
    'Personal',
    'Financial',
    'Technical',
    'Medical',
    'Legal',
    'Insurance',
    'Other'
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private sensitiveDataService: SensitiveDataService,
    private snackBar: MatSnackBar
  ) {
    this.initializeForm();
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEdit = true;
        this.dataId = +params['id'];
        this.loadDataForEdit();
      }
    });
  }

  private initializeForm() {
    this.dataForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.maxLength(500)]],
      sensitiveInfo: ['', Validators.required],
      additionalNotes: [''],
      category: [''],
      createdBy: ['']
    });
  }

  private loadDataForEdit() {
    if (this.dataId) {
      this.sensitiveDataService.getSensitiveDataById(this.dataId).subscribe({
        next: (data) => {
          this.dataForm.patchValue({
            title: data.title,
            description: data.description,
            sensitiveInfo: data.sensitiveInfo,
            additionalNotes: data.additionalNotes,
            category: data.category,
            createdBy: data.createdBy
          });
        },
        error: (error) => {
          console.error('Error loading data for edit:', error);
          this.showError('Failed to load data for editing');
          this.goBack();
        }
      });
    }
  }

  onSubmit() {
    if (this.dataForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      const formData: SensitiveDataRequest = this.dataForm.value;

      if (this.isEdit && this.dataId) {
        this.sensitiveDataService.updateSensitiveData(this.dataId, formData).subscribe({
          next: (result) => {
            this.showSuccess('Data updated successfully');
            this.router.navigate(['/dashboard']);
          },
          error: (error) => {
            console.error('Error updating data:', error);
            this.showError('Failed to update data');
            this.isSubmitting = false;
          }
        });
      } else {
        this.sensitiveDataService.createSensitiveData(formData).subscribe({
          next: (result) => {
            this.showSuccess('Data created successfully');
            this.router.navigate(['/dashboard']);
          },
          error: (error) => {
            console.error('Error creating data:', error);
            this.showError('Failed to create data');
            this.isSubmitting = false;
          }
        });
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched() {
    Object.keys(this.dataForm.controls).forEach(key => {
      const control = this.dataForm.get(key);
      control?.markAsTouched();
    });
  }

  goBack() {
    this.router.navigate(['/dashboard']);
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