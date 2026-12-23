import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import {MatCardModule} from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { AuthService } from '../auth.service';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { ForgotPassword } from './forgot-password/forgot-password';

@Component({
  selector: 'app-side-login',
  imports: [
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatCheckboxModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './side-login.component.html',
  styleUrls: ['./side-login.component.scss']
})
export class AppSideLoginComponent {
  loginForm: FormGroup;
  isSubmitting = false;
  errorMessage = '';
  hidePassword = true;

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  constructor() {
    this.loginForm = this.fb.group({
      empNo: ['', [Validators.required]],
      password: ['', Validators.required],
      rememberMe: [false]
    });
    this.loadRememberedUser();
  }

  loadRememberedUser(): void {
    const rememberMe = localStorage.getItem('rememberMe') === 'true';
    const rememberedEmpNo = localStorage.getItem('rememberedEmpNo');

    if (rememberMe && rememberedEmpNo) {
      this.loginForm.patchValue({
        empNo: rememberedEmpNo,
        rememberMe: true
      });
    }
  }

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

  submit() {
    if (this.loginForm.invalid || this.isSubmitting) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.errorMessage = '';
    this.isSubmitting = true;

    const rememberMe = this.loginForm.get('rememberMe')?.value;
    const empNo = this.loginForm.get('empNo')?.value;
    const password = this.loginForm.get('password')?.value;
    if (rememberMe) {
      localStorage.setItem('rememberedEmpNo', empNo);
      localStorage.setItem('rememberMe', 'true');
    } else {
      localStorage.removeItem('rememberedEmpNo');
      localStorage.removeItem('rememberedPassword');
      localStorage.removeItem('rememberMe');
    }

    this.auth.login({ empNo, password }).subscribe({
      next: (res: any) => {
        this.isSubmitting = false;
        this.auth.storeAuthData(res.data);
        this.router.navigateByUrl('/dashboard');
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err?.error?.message || 'Invalid credentials. Please try again.';
        console.error('Login failed', err);
      },
    });
  }

  openForgotPasswordDialog(): void {
    this.dialog.open(ForgotPassword, {
      width: '400px',
      disableClose: true,
      autoFocus: true
    });
  }
}
