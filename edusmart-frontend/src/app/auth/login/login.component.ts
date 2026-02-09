import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Role } from '../../models';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    template: `
    <div class="min-h-screen gradient-hero flex items-center justify-center p-4">
      <div class="w-full max-w-md">
        <!-- Logo -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-xl mb-4">
            <svg class="w-10 h-10 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 class="text-3xl font-bold text-white mb-2">EduSmart</h1>
          <p class="text-primary-100">Sign in to your account</p>
        </div>

        <!-- Login Card -->
        <div class="card-glass p-8 animate-scale-in">
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <!-- Error Alert -->
            <div *ngIf="error" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              {{ error }}
            </div>

            <!-- Email -->
            <div class="mb-5">
              <label class="label">Email Address</label>
              <input
                type="email"
                formControlName="email"
                class="input"
                [class.input-error]="loginForm.get('email')?.invalid && loginForm.get('email')?.touched"
                placeholder="you@example.com"
              />
              <p *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched" class="text-red-500 text-xs mt-1">
                Please enter a valid email
              </p>
            </div>

            <!-- Password -->
            <div class="mb-6">
              <label class="label">Password</label>
              <input
                type="password"
                formControlName="password"
                class="input"
                [class.input-error]="loginForm.get('password')?.invalid && loginForm.get('password')?.touched"
                placeholder="••••••••"
              />
              <p *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched" class="text-red-500 text-xs mt-1">
                Password is required
              </p>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              [disabled]="loading || loginForm.invalid"
              class="btn-primary w-full py-3 text-lg"
            >
              <span *ngIf="loading" class="animate-spin mr-2">⏳</span>
              {{ loading ? 'Signing in...' : 'Sign In' }}
            </button>
          </form>

          <!-- Register Link -->
          <p class="text-center mt-6 text-gray-600">
            Don't have an account?
            <a routerLink="/register" class="text-primary-600 font-semibold hover:text-primary-700">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
    loginForm: FormGroup;
    loading = false;
    error = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required]
        });
    }

    onSubmit(): void {
        if (this.loginForm.invalid) return;

        this.loading = true;
        this.error = '';

        this.authService.login(this.loginForm.value).subscribe({
            next: (response) => {
                if (response.success) {
                    this.navigateToDashboard(response.data.role);
                }
            },
            error: (err) => {
                this.loading = false;
                this.error = err.error?.message || 'Login failed. Please try again.';
            },
            complete: () => {
                this.loading = false;
            }
        });
    }

    private navigateToDashboard(role: Role): void {
        switch (role) {
            case Role.ADMIN:
                this.router.navigate(['/admin']);
                break;
            case Role.INSTRUCTOR:
                this.router.navigate(['/instructor']);
                break;
            case Role.STUDENT:
            default:
                this.router.navigate(['/student']);
                break;
        }
    }
}
