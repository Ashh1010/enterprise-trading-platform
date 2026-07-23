import { Routes } from "@angular/router"

export const Authentication_Routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then(c => c.Login)
    },
    {
        path: 'forgotPassword',
        loadComponent: () => import('./pages/forgot-password/forgot-password').then(c => c.ForgotPassword)
    }
]