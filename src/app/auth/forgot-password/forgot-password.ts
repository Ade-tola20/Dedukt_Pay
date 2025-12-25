import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { COLORS } from '../../shared/colors';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './forgot-password.html',
})
export class ForgotPassword {
  colors = COLORS;
  showToast = false;

  email = '';
  emailInvalid = false;

  linkSent = false;
  countdown = 0;
  private interval: any;

  showPasswordForm = false;
  newPassword = '';
  confirmPassword = '';
  passwordError = false;
  confirmError = false;

  constructor(private cdr: ChangeDetectorRef, private router: Router) {}

  get isButtonDisabled(): boolean {
    return !this.isValidEmail || this.countdown > 0;
  }

  get isValidEmail(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim());
  }

  get buttonText(): string {
    if (!this.linkSent) return 'Send reset link';
    return 'Resend link';
  }

  get linkSentInitial(): boolean {
    return this.linkSent && this.countdown === 30;
  }

  get formattedCountdown(): string {
    const minutes = Math.floor(this.countdown / 60);
    const seconds = this.countdown % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  get isButtonEnabledAndValid(): boolean {
    return this.isValidEmail && this.countdown === 0;
  }

  onEmailChange() {
    this.emailInvalid = !this.isValidEmail && this.email.length > 0;
  }

  get isResetValid(): boolean {
    return (
      this.newPassword.length >= 8 &&
      this.confirmPassword === this.newPassword &&
      !this.passwordError &&
      !this.confirmError
    );
  }

  validatePassword() {
    const pwd = this.newPassword;
    // Example requirement: min 8 chars, 1 letter, 1 number
    const hasLetter = /[a-zA-Z]/.test(pwd);
    const hasNumber = /\d/.test(pwd);
    const hasMinLength = pwd.length >= 8;

    this.passwordError = !(hasLetter && hasNumber && hasMinLength);
  }

  validateConfirmPassword() {
    this.confirmError = this.confirmPassword !== this.newPassword;
  }

  onSendLink() {
    if (!this.isValidEmail) {
      this.emailInvalid = true;
      return;
    }

    this.emailInvalid = false;
    this.linkSent = true;
    this.countdown = 30;

    this.interval = setInterval(() => {
      this.countdown--;

      if (this.countdown <= 0) {
        this.countdown = 0;
        clearInterval(this.interval);
        this.interval = null;
        this.showPasswordForm = true;
      }

      this.cdr.detectChanges();

      console.log('Countdown:', this.formattedCountdown);
    }, 1000);

    console.log('Sending reset link to:', this.email.trim());
  }

  onResetPassword() {
    this.validatePassword();
    this.validateConfirmPassword();

    if (this.passwordError || this.confirmError) return;

    // Success!
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
      this.router.navigate(['/login']); // Redirect after 2 seconds
    }, 2000);

    console.log('Password reset successful for:', this.email);
  }

  ngOnDestroy() {
    if (this.interval) clearInterval(this.interval);
  }

  closeToast() {
    this.showToast = false;
  }
}
