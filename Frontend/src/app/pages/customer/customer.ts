import { Component } from '@angular/core';
import { CustomerService } from './services/customer.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './customer.html',
  styleUrl: './customer.scss',
})
export class Customer {
  customer = {
    name: '',
    customerType: '',
    customerCode: '',
    contactPerson: '',
    email: '',
    phone: '',
    website: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    country: '',
    postalCode: '',
  };

  selectedFiles: { [key: string]: File } = {};
  
  // Track remarks separately to avoid TS2339 errors
  documentRemarks: { [key: string]: string } = {
    'KYC': '',
    'EXPORT': '',
    'EUC': ''
  };

  constructor(private customerService: CustomerService) {}

  get isAirlineOrMro(): boolean {
    return this.customer.customerType === 'AIRLINE' || this.customer.customerType === 'MRO';
  }

  // Called when dropdown changes
  onTypeChange() {
    // Reset file selection and remarks, but NOT the customerType itself
    this.selectedFiles = {};
    this.documentRemarks = { 'KYC': '', 'EXPORT': '', 'EUC': '' };
  }

  onFileSelected(event: any, type: string) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFiles[type] = file;
    }
  }

  saveCustomer() {
    const formData = new FormData();
    formData.append('name', this.customer.name);
    formData.append('customerType', this.customer.customerType);
    formData.append('customerCode', this.customer.customerCode);
    formData.append('contactPerson', this.customer.contactPerson);
    formData.append('email', this.customer.email);
    formData.append('phone', this.customer.phone);
    formData.append('website', this.customer.website);
    formData.append('addressLine1', this.customer.addressLine1);
    formData.append('addressLine2', this.customer.addressLine2);
    formData.append('city', this.customer.city);
    formData.append('state', this.customer.state);
    formData.append('country', this.customer.country);
    formData.append('postalCode', this.customer.postalCode);

    const documentMetadata: any[] = [];
    const currentYear = new Date().getFullYear();
    const expiryDate = `${currentYear}-12-31`;

    Object.keys(this.selectedFiles).forEach((typeKey) => {
      formData.append('documents', this.selectedFiles[typeKey]);

      documentMetadata.push({
        documentType: typeKey === 'EXPORT' ? 'EXPORT_COMPLIANCE' : typeKey,
        isOneTime: this.customer.customerType === 'OTHER',
        validFrom: new Date().toISOString().split('T')[0],
        validTo: this.customer.customerType === 'OTHER' ? null : expiryDate,
        remarks: this.documentRemarks[typeKey] || '',
        status: 'ACTIVE'
      });
    });

    formData.append('metadata', JSON.stringify(documentMetadata));

    this.customerService.saveCustomer(formData).subscribe({
      next: () => {
        alert('Customer saved successfully');
        this.fullReset(); // Clears everything after success
      },
      error: (err) => alert('Error: ' + (err.error?.message || err.message))
    });
  }

  fullReset() {
    this.customer = {
      name: '', customerType: '', customerCode: '', contactPerson: '', email: '', phone: '', website: '',
      addressLine1: '', addressLine2: '', city: '', state: '', country: '', postalCode: ''
    };
    this.selectedFiles = {};
    this.documentRemarks = { 'KYC': '', 'EXPORT': '', 'EUC': '' };
  }
}
