import { Component } from '@angular/core';
import { Sidebar } from '../layout/sidebar/sidebar';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { COLORS } from '../shared/colors';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  imports: [CommonModule, RouterModule, Sidebar, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {
  colors = COLORS;
  showToast = false;
  

  // Initiation Day State
  editingInitiation = false;
  initiationDay = 22; // current value
  tempInitiationDay = 22; // temporary value during edit

  // Commencement Day State
  editingCommencement = false;
  commencementDay = 25;
  tempCommencementDay = 25;

  // End Day State
  editingEnd = false;
  endDay = 5;
  tempEndDay = 5;

  // Notification Channel State
  editingNotification = false;
  selectedChannel: 'email' | 'slack' = 'slack';
  emails: string[] = ['otis@dedukt.com']; // default emails

  toggleInitiationEdit() {
    if (this.editingInitiation) {
      this.initiationDay = this.tempInitiationDay;
      this.showSuccessToast();
    } else {
      this.tempInitiationDay = this.initiationDay;
    }
    this.editingInitiation = !this.editingInitiation;
  }

  toggleCommencementEdit() {
    if (this.editingCommencement) {
      this.commencementDay = this.tempCommencementDay;
      this.showSuccessToast();
    } else {
      this.tempCommencementDay = this.commencementDay;
    }
    this.editingCommencement = !this.editingCommencement;
  }

  toggleEndEdit() {
    if (this.editingEnd) {
      this.endDay = this.tempEndDay;
      this.showSuccessToast();
    } else {
      this.tempEndDay = this.endDay;
    }
    this.editingEnd = !this.editingEnd;
  }

  toggleNotificationEdit() {
    if (this.editingNotification) {
      console.log('Saving notification settings:', {
        channel: this.selectedChannel,
        emails: this.emails.filter((e) => e.trim() !== ''),
      });
      this.showSuccessToast();
    }
    this.editingNotification = !this.editingNotification;
  }

  addEmailInput() {
    this.emails = [...this.emails, ''];
  }

  removeEmail(index: number) {
    this.emails = this.emails.filter((_, i) => i !== index);
  }

  trackByEmailIndex(index: number, email: string): number {
    return index;
  }

  showSuccessToast() {
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 4000); // Auto-hide after 4 seconds
  }

  closeToast() {
    this.showToast = false;
  }
}
