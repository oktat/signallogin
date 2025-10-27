import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./login/login.component').then((c) => c.LoginComponent)
    },
    {
        path: 'employee',
        loadComponent: () => import('./employee/employee.component').then((c) => c.EmployeeComponent)
    }
];
