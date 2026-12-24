/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CompanyService } from '../company.service';
import { Company } from '../company';

@Component({
  selector: 'app-company-detailed',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './company-detailed.component.html',
  styleUrl: './company-detailed.component.scss'
})
export class CompanyDetailedComponent implements OnInit {
  private companyService = inject(CompanyService);
  private route = inject(ActivatedRoute);

  company: Company | null = null;
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.getCompanyInfo();
  }

  getCompanyInfo(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.isLoading = false;
      this.errorMessage = 'Invalid customer ID.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.companyService.getCompanyInfo(id).subscribe({
      next: (response: any) => {
        this.company = response;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching customer details:', error);
        this.errorMessage = error?.error?.message || 'Unable to load customer details.';
        this.isLoading = false;
      }
    });
  }
}
