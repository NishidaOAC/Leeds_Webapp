import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SupplierService } from '../services/supplier.service';
import { MatDialog } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Confirmdeletedialog } from '../../common/confirmdeletedialog/confirmdeletedialog';

export interface Document {
  id: string;
  documentType: string;
  fileName: string;
  status: string;
  created_at: string;
  fileSize?: number;
  validTo?: string;
  remarks?: string;
}

@Component({
  selector: 'app-supplier-documents',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatTooltipModule
  ],
  templateUrl: './supplier-documents.html',
  styleUrl: './supplier-documents.scss',
})
export class SupplierDocuments implements OnInit {
  displayedRefColumns: string[] = ['index', 'companyName', 'email', 'phone', 'response'];
  displayedDocColumns: string[] = ['documentType', 'fileName', 'meta', 'validTo', 'actions'];

  role: string = '';
    ngOnInit(): void {
       const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadSupplierDetails(id);
    }
  
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      this.role = user.power; // Corresponds to Sequelize ENUM: 'QualityAdmin', 'Admin', etc.
    }
  }

  // Only users with power === 'QualityAdmin' get full edit/delete privileges
  get isQualityAdmin(): boolean {
    return this.role === 'QualityAdmin';
  }

  supplierData: any = null; 
  documents: Document[] = [];
  loading: boolean = true;

  selectedDocUrl: SafeResourceUrl | string | null = null;
  selectedDocName: string = '';
  isPdf: boolean = false;

  private route = inject(ActivatedRoute);
  private supplierService = inject(SupplierService);
  private sanitizer = inject(DomSanitizer);



  loadSupplierDetails(id: string): void {
    this.loading = true;
    this.supplierService.getSupplierById(id).subscribe({
      next: (data) => {
        this.supplierData = data;
        this.documents = data.Documents || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching docs', err);
        this.loading = false;
      }
    });
  }

  // --- HELPER METHODS FOR TRADE REFS ---
  isJson(str: string | undefined): boolean {
    if (!str || str.trim() === '') return false;
    try {
      const result = JSON.parse(str);
      return (typeof result === 'object' && result !== null);
    } catch (e) {
      return false;
    }
  }

  getParsedRefs(remarks: string | undefined) {
    if (!remarks) return [];
    try {
      return JSON.parse(remarks);
    } catch (e) {
      return [];
    }
  }

  // --- UI HELPERS ---
  formatFileSize(bytes: number | undefined): string {
    if (!bytes || bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  isNearExpiry(expiryDate: string | undefined): boolean {
    if (!expiryDate) return false;
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays < 30;
  }
previewDoc(documentId: string, fileName: string) {
  this.supplierService.viewSupplierDocument(documentId).subscribe({
    next: (res: any) => {
      if (res.success && res.url) {
        // Open the secure S3 link in a new tab
        window.open(res.url, '_blank');
      }
    },
    error: (err) => {
      alert(err.error?.message || 'Error generating preview link');
    }
  });
}

private dialog = inject(MatDialog);
deleteDocument(docId: number | string): void {
    // Find document name for the dialog text display
    const docToDelete = this.documents.find(doc => doc.id === docId);
    const fileName = docToDelete ? docToDelete.fileName : 'this document';

    // 1. Open Material Dialog
    const dialogRef = this.dialog.open(Confirmdeletedialog, {
      width: '400px',
      data: { name: fileName }
    });

    // 2. Listen to user response
    dialogRef.afterClosed().subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.loading = true;

        this.supplierService.deleteSupplierDocument(docId).subscribe({
          next: () => {
            // Remove deleted item from local array
            this.documents = this.documents.filter(doc => doc.id !== docId);
            this.loading = false;
          },
          error: (error) => {
            this.loading = false;
            console.error('Error deleting document:', error);
          }
        });
      }
    });
  }
  
  previewDocy(docId: string, fileName: string): void {
    this.supplierService.viewDocument(docId).subscribe({
      next: (res: any) => {
        this.selectedDocName = fileName;
        this.isPdf = fileName.toLowerCase().endsWith('.pdf');
        this.selectedDocUrl = this.isPdf 
          ? this.sanitizer.bypassSecurityTrustResourceUrl(res.url) 
          : res.url;
      },
      error: (err) => console.error('Error previewing document', err)
    });
  }

  openUploadModal(): void {}
  closePreview(): void { this.selectedDocUrl = null; }
}