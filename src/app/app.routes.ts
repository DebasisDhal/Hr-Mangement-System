import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { EmployeeComponent } from './pages/employee/employee.component';
import { ApplicationInitStatus } from '@angular/core';
import { JobApplicationComponent } from './pages/job-application/job-application.component';
import { DepartmentComponent } from './pages/department/department.component';
import { authGuard } from './pages/auth.guard';
import { LoginComponent } from './pages/login/login.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    component: LoginComponent,
   
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
    data: { roles: ['SuperAdmin'] },
  },


  {
    path: 'employees',
    component: EmployeeComponent,
    canActivate: [authGuard],
    data: { roles: ['SuperAdmin', 'HR'] },
  },

  {
    path: 'applicant',
    component: JobApplicationComponent,
    canActivate: [authGuard],
    data: { roles: ['SuperAdmin', 'HR'] },
  },

  {
    path: 'departments',
    component: DepartmentComponent,
    canActivate: [authGuard],
    data: { roles: ['SuperAdmin'] },
  },
   
];
