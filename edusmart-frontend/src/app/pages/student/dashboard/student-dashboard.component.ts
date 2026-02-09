import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { EnrollmentService } from '../../../services/enrollment.service';
import { GradeService } from '../../../services/assessment.service';
import { Enrollment, Grade, ApiResponse } from '../../../models';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="animate-fade-in">
      <!-- Welcome Banner -->
      <div class="card gradient-hero text-white p-8 mb-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold mb-2">Welcome back, {{ userName }}! 👋</h1>
            <p class="text-primary-100">Ready to continue your learning journey?</p>
          </div>
          <div class="hidden md:block">
            <a routerLink="/student/browse" class="btn bg-white text-primary-600 hover:bg-primary-50">
              Browse Courses
            </a>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="stat-card">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
              <svg class="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <p class="stat-value">{{ enrollments.length }}</p>
              <p class="stat-label">Enrolled Courses</p>
            </div>
          </div>
        </div>

        <div class="stat-card">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p class="stat-value">{{ completedCount }}</p>
              <p class="stat-label">Completed</p>
            </div>
          </div>
        </div>

        <div class="stat-card">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
              <svg class="w-6 h-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <p class="stat-value">{{ averageGrade | number:'1.0-0' }}%</p>
              <p class="stat-label">Average Grade</p>
            </div>
          </div>
        </div>

        <div class="stat-card">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p class="stat-value">{{ grades.length }}</p>
              <p class="stat-label">Graded Assessments</p>
            </div>
          </div>
        </div>
      </div>

      <!-- My Courses -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="card">
            <div class="p-6 border-b border-gray-100">
              <h2 class="text-lg font-semibold text-gray-900">My Courses</h2>
            </div>
            <div class="divide-y divide-gray-100">
              <div *ngFor="let enrollment of enrollments" class="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                    <span class="text-primary-600 font-bold">{{ enrollment.courseTitle.charAt(0) }}</span>
                  </div>
                  <div>
                    <h3 class="font-medium text-gray-900">{{ enrollment.courseTitle }}</h3>
                    <p class="text-sm text-gray-500">Enrolled {{ enrollment.enrollmentDate | date:'mediumDate' }}</p>
                  </div>
                </div>
                <span [class]="getStatusClass(enrollment.status)">{{ enrollment.status }}</span>
              </div>
              <div *ngIf="enrollments.length === 0" class="p-8 text-center text-gray-500">
                <p>No courses yet.</p>
                <a routerLink="/student/browse" class="text-primary-600 hover:underline">Browse courses to get started</a>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Grades -->
        <div class="card">
          <div class="p-6 border-b border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900">Recent Grades</h2>
          </div>
          <div class="divide-y divide-gray-100">
            <div *ngFor="let grade of grades.slice(0, 5)" class="p-4">
              <div class="flex justify-between items-start mb-1">
                <h3 class="font-medium text-gray-900 text-sm">{{ grade.assessmentTitle }}</h3>
                <span class="text-lg font-bold" [class.text-green-600]="grade.score >= grade.maxScore * 0.7" [class.text-yellow-600]="grade.score >= grade.maxScore * 0.5 && grade.score < grade.maxScore * 0.7" [class.text-red-600]="grade.score < grade.maxScore * 0.5">
                  {{ grade.score }}/{{ grade.maxScore }}
                </span>
              </div>
              <p class="text-xs text-gray-500">{{ grade.gradedAt | date:'medium' }}</p>
            </div>
            <div *ngIf="grades.length === 0" class="p-6 text-center text-gray-500 text-sm">
              No grades yet
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class StudentDashboardComponent implements OnInit {
  enrollments: Enrollment[] = [];
  grades: Grade[] = [];
  userName = '';

  get completedCount(): number {
    return this.enrollments.filter(e => e.status === 'COMPLETED').length;
  }

  get averageGrade(): number {
    if (this.grades.length === 0) return 0;
    const total = this.grades.reduce((sum, g) => sum + (g.score / g.maxScore) * 100, 0);
    return total / this.grades.length;
  }

  constructor(
    private authService: AuthService,
    private enrollmentService: EnrollmentService,
    private gradeService: GradeService
  ) {
    this.userName = this.authService.currentUser?.name || 'Student';
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.enrollmentService.getMyEnrollments().subscribe({
      next: (res: ApiResponse<Enrollment[]>) => this.enrollments = res.data || []
    });

    this.gradeService.getMyGrades().subscribe({
      next: (res: ApiResponse<Grade[]>) => this.grades = res.data || []
    });
  }

  getStatusClass(status: string): string {
    const classes: Record<string, string> = {
      'ACTIVE': 'badge-success',
      'COMPLETED': 'badge-primary',
      'PENDING': 'badge-warning',
      'DROPPED': 'badge-danger'
    };
    return classes[status] || 'badge';
  }
}
