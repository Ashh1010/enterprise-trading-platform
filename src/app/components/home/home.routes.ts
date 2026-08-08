import { Routes } from "@angular/router";

export const Home_Routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./home').then(c => c.Home),
        children: [
            // {
            //     path: '',
            //     redirectTo: 'parentComp',
            //     pathMatch: "full"
            // },
            {
                path: 'parentComp',
                loadComponent: () => import('../parent-comp/parent-comp').then(c => c.ParentComp)
            },
            {
                path: 'rxjs',
                loadComponent: () => import('../rxjs/rxjs').then(c => c.Rxjs)
            },
            {
                path: 'tdrForm',
                loadComponent: () => import('../forms/template-driven-forms/template-driven-forms').then(c => c.TemplateDrivenForms)
            },
            {
                path: 'reactiveForm',
                loadComponent: () => import('../forms/reactive-forms/reactive-forms').then(c => c.ReactiveForms)
            },
            {
                path: 'pipes',
                loadComponent: () => import('../pipes-practice/pipes-practice').then(c => c.PipesPractice)
            },
            {
                path: 'pagination',
                loadComponent: () => import('../pagination/pagination').then(c => c.Pagination)
            },
            {
                path: 'signals',
                loadComponent: () => import('../signals/signals').then(c => c.Signals)
            },
            {
                path: 'crudOperations',
                loadComponent: () => import('../crud-operations/crud-operations').then(c => c.CrudOperations)
            },
            {
                path: 'crudPostPut/:id',
                loadComponent: () => import('../crud-post-put/crud-post-put').then(c => c.CrudPostPut)
            },
            {
                path: 'subjects',
                loadComponent: () => import('../subjects/subjects').then(c => c.Subjects)
            }
        ]
    }
]