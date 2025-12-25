import { Routes } from '@angular/router';
import { Auth } from './auth/auth'
import { Settings } from './settings/settings'
import { ForgotPassword } from './auth/forgot-password/forgot-password';

export const routes: Routes = [
    { path: '', component: Auth },
    { path: 'settings', component: Settings },
    { path: 'forgot-password', component: ForgotPassword },
];
