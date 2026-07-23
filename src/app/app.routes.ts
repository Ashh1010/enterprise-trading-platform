import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        loadChildren: () => import('./components/home/home.routes').then(m => m.Home_Routes),
    },
    {
        path: 'auth',
        loadChildren: () => import('./features/authentication/authentication.route').then(c => c.Authentication_Routes)
    },
    {
        path: '**',
        loadComponent: () => import('./features/not-found/not-found').then(c => c.NotFoundComponent)
    }
]
