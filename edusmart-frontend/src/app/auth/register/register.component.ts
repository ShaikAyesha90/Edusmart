import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Role } from '../../models';

@Component({
    selector: 'app-register',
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
          <h1 class="text-3xl font-bold text-white mb-2">Join EduSmart</h1>
          <p class="text-primary-100">Create your account</p>
        </div>

        <!-- Register Card -->
        <div class="card-glass p-8 animate-scale-in">
          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
            <!-- Error Alert -->
            <div *ngIf="error" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              {{ error }}
            </div>

            <!-- Name -->
            <div class="mb-4">
              <label class="label">Full Name</label>
              <input
                type="text"
                formControlName="name"
                class="input"
                placeholder="John Doe"
              />
              <p *ngIf="registerForm.get('name')?.invalid && registerForm.get('name')?.touched" class="text-red-500 text-xs mt-1">
                Name is required
              </p>
            </div>

            <!-- Email -->
            <div class="mb-4">
              <label class="label">Email Address</label>
              <input
                type="email"
                formControlName="email"
                class="input"
                placeholder="you@example.com"
              />
              <p *ngIf="registerForm.get('email')?.invalid && registerForm.get('email')?.touched" class="text-red-500 text-xs mt-1">
                Please enter a valid email
              </p>
            </div>

            <!-- Password -->
            <div class="mb-4">
              <label class="label">Password</label>
              <input
                type="password"
                formControlName="password"
                class="input"
                placeholder="••••••••"
              />
              <p *ngIf="registerForm.get('password')?.invalid && registerForm.get('password')?.touched" class="text-red-500 text-xs mt-1">
                Password must be at least 6 characters
              </p>
            </div>

            <!-- Role -->
            <div class="mb-6">
              <label class="label">I am a</label>
              <div class="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  (click)="selectRole(Role.STUDENT)"
                  [class]="registerForm.get('role')?.value === Role.STUDENT ? 'btn-primary' : 'btn-secondary'"
                  class="py-3"
                >
                  🎓 Student
                </button>
                <button
                  type="button"
                  (click)="selectRole(Role.INSTRUCTOR)"
                  [class]="registerForm.get('role')?.value === Role.INSTRUCTOR ? 'btn-primary' : 'btn-secondary'"
                  class="py-3"
                >
                  👨‍🏫 Instructor
                </button>
              </div>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              [disabled]="loading || registerForm.invalid"
              class="btn-primary w-full py-3 text-lg"
            >
              {{ loading ? 'Creating Account...' : 'Create Account' }}
            </button>
          </form>

          <!-- Login Link -->
          <p class="text-center mt-6 text-gray-600">
            Already have an account?
            <a routerLink="/login" class="text-primary-600 font-semibold hover:text-primary-700">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
    registerForm: FormGroup;
    loading = false;
    error = '';
    Role = Role;

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.registerForm = this.fb.group({
            name: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]],
            role: [Role.STUDENT, Validators.required]
        });
    }

    selectRole(role: Role): void {
        this.registerForm.patchValue({ role });
    }

    onSubmit(): void {
        if (this.registerForm.invalid) return;

        this.loading = true;
        this.error = '';

        this.authService.register(this.registerForm.value).subscribe({
            next: (response) => {
                if (response.success) {
                    this.navigateToDashboard(response.data.role);
                }
            },
            error: (err) => {
                this.loading = false;
                this.error = err.error?.message || 'Registration failed. Please try again.';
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
