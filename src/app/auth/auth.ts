// src/app/auth/auth.component.ts
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { COLORS } from '../shared/colors';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  colors = COLORS;

  loginForm: FormGroup;
  showPassword = false;
  showToast = false;
  loginError = false;

  private correctEmail = 'paschal@dedukt.com';
  private correctPassword = 'dedukt123';

  // Error flags for server-side validation (wrong credentials)
  emailServerError = false;
  passwordServerError = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      remember: [false],
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  get isFormValid(): boolean {
    return this.loginForm.valid && !this.loginError;
  }

  onSubmit() {
    if (!this.loginForm.valid) return;

    const email = this.loginForm.get('email')?.value.trim();
    const password = this.loginForm.get('password')?.value;

    // Reset previous server errors
    this.emailServerError = false;
    this.passwordServerError = false;
    this.showToast = false;

    let hasError = false;

    if (email !== this.correctEmail) {
      this.emailServerError = true;
      hasError = true;
    }

    if (password !== this.correctPassword) {
      this.passwordServerError = true;
      hasError = true;
    }

    if (hasError) {
      // Wrong credentials → show errors
      return;
    }

    // Correct credentials → show success toast briefly then navigate
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
      this.router.navigate(['/settings']);
    }, 2000); // Show toast for 2 seconds then redirect
  }

  closeToast() {
    this.showToast = false;
  }
}
