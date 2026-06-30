import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell';
import { Dashboard } from './features/dashboard/dashboard';
import { LoginComponent } from './features/login/login';
import { NotFoundComponent } from './features/not-found/not-found';

export const routes: Routes = [
    {
        path: '',
        component: ShellComponent,
        children: [
            {
                path: '',
                component: Dashboard
            }
        ]
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: '**',
        component: NotFoundComponent
    }
]
