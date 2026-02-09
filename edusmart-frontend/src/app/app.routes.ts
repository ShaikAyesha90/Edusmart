import { Routes } from '@angular/router';
import { AuthGuard, GuestGuard, RoleGuard } from './guards';
import { Role } from './models';

export const routes: Routes = [
    // Auth Routes (Guest Only)
    {
        path: 'login',
        loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent),
        canActivate: [GuestGuard]
    },
    {
        path: 'register',
        loadComponent: () => import('./auth/register/register.component').then(m => m.RegisterComponent),
        canActivate: [GuestGuard]
    },

    // Student Routes
    {
        path: 'student',
        loadComponent: () => import('./shared/layout/layout.component').then(m => m.LayoutComponent),
        canActivate: [RoleGuard],
        data: { roles: [Role.STUDENT] },
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/student/dashboard/student-dashboard.component').then(m => m.StudentDashboardComponent)
            },
            {
                path: 'courses',
                loadComponent: () => import('./pages/student/dashboard/student-dashboard.component').then(m => m.StudentDashboardComponent)
            },
            {
                path: 'grades',
                loadComponent: () => import('./pages/student/dashboard/student-dashboard.component').then(m => m.StudentDashboardComponent)
            },
            {
                path: 'browse',
                loadComponent: () => import('./pages/student/dashboard/student-dashboard.component').then(m => m.StudentDashboardComponent)
            }
        ]
    },

    // Instructor Routes
    {
        path: 'instructor',
        loadComponent: () => import('./shared/layout/layout.component').then(m => m.LayoutComponent),
        canActivate: [RoleGuard],
        data: { roles: [Role.INSTRUCTOR] },
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/instructor/dashboard/instructor-dashboard.component').then(m => m.InstructorDashboardComponent)
            },
            {
                path: 'courses',
                loadComponent: () => import('./pages/instructor/dashboard/instructor-dashboard.component').then(m => m.InstructorDashboardComponent)
            },
            {
                path: 'courses/:id',
                loadComponent: () => import('./pages/instructor/dashboard/instructor-dashboard.component').then(m => m.InstructorDashboardComponent)
            },
            {
                path: 'assessments',
                loadComponent: () => import('./pages/instructor/dashboard/instructor-dashboard.component').then(m => m.InstructorDashboardComponent)
            },
            {
                path: 'grading',
                loadComponent: () => import('./pages/instructor/dashboard/instructor-dashboard.component').then(m => m.InstructorDashboardComponent)
            },
            {
                path: 'students',
                loadComponent: () => import('./pages/instructor/dashboard/instructor-dashboard.component').then(m => m.InstructorDashboardComponent)
            }
        ]
    },

    // Admin Routes
    {
        path: 'admin',
        loadComponent: () => import('./shared/layout/layout.component').then(m => m.LayoutComponent),
        canActivate: [RoleGuard],
        data: { roles: [Role.ADMIN] },
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/admin/dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
            },
            {
                path: 'users',
                loadComponent: () => import('./pages/admin/dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
            },
            {
                path: 'courses',
                loadComponent: () => import('./pages/admin/dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
            },
            {
                path: 'analytics',
                loadComponent: () => import('./pages/admin/dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
            },
            {
                path: 'settings',
                loadComponent: () => import('./pages/admin/dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
            }
        ]
    },

    // Default & Redirects
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: '**', redirectTo: '/login' }
];
