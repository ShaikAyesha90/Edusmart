import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { CourseService } from '../../../services/course.service';
import { Course, ApiResponse } from '../../../models';

@Component({
  selector: 'app-instructor-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="animate-fade-in">
      <!-- Welcome Banner -->
      <div class="card gradient-hero text-white p-8 mb-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold mb-2">Hello, {{ userName }}! 📚</h1>
            <p class="text-primary-100">Manage your courses and track student progress</p>
          </div>
          <div class="hidden md:block">
            <a routerLink="/instructor/courses/new" class="btn bg-white text-primary-600 hover:bg-primary-50">
              + Create Course
            </a>
          </div>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="stat-card">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
              <svg class="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <p class="stat-value">{{ courses.length }}</p>
              <p class="stat-label">Total Courses</p>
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
              <p class="stat-value">{{ publishedCount }}</p>
              <p class="stat-label">Published</p>
            </div>
          </div>
        </div>

        <div class="stat-card">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
              <svg class="w-6 h-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p class="stat-value">{{ draftCount }}</p>
              <p class="stat-label">Drafts</p>
            </div>
          </div>
        </div>

        <div class="stat-card">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div>
              <p class="stat-value">--</p>
              <p class="stat-label">Total Students</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Courses Grid -->
      <div class="card">
        <div class="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 class="text-lg font-semibold text-gray-900">My Courses</h2>
          <a routerLink="/instructor/courses/new" class="btn-primary text-sm py-2">
            + New Course
          </a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          <div *ngFor="let course of courses" class="card border border-gray-200 hover:shadow-lg transition-shadow">
            <div class="p-6">
              <div class="flex items-start justify-between mb-4">
                <div class="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                  <span class="text-xl">📚</span>
                </div>
                <span [class]="getStatusClass(course.status)">{{ course.status }}</span>
              </div>
              <h3 class="font-semibold text-gray-900 mb-2">{{ course.title }}</h3>
              <p class="text-sm text-gray-500 mb-4 line-clamp-2">{{ course.description || 'No description' }}</p>
              <div class="flex gap-2">
                <a [routerLink]="['/instructor/courses', course.id]" class="btn-secondary text-xs py-1.5">
                  Manage
                </a>
                <button *ngIf="course.status === 'DRAFT'" (click)="publishCourse(course)" class="btn-primary text-xs py-1.5">
                  Publish
                </button>
              </div>
            </div>
          </div>
          <div *ngIf="courses.length === 0" class="col-span-full text-center py-12 text-gray-500">
            <p class="mb-4">No courses yet</p>
            <a routerLink="/instructor/courses/new" class="btn-primary">Create Your First Course</a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class InstructorDashboardComponent implements OnInit {
  courses: Course[] = [];
  userName = '';

  get publishedCount(): number {
    return this.courses.filter(c => c.status === 'PUBLISHED').length;
  }

  get draftCount(): number {
    return this.courses.filter(c => c.status === 'DRAFT').length;
  }

  constructor(
    private authService: AuthService,
    private courseService: CourseService
  ) {
    this.userName = this.authService.currentUser?.name || 'Instructor';
  }

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courseService.getMyCourses().subscribe({
      next: (res: ApiResponse<Course[]>) => this.courses = res.data || []
    });
  }

  publishCourse(course: Course): void {
    this.courseService.publishCourse(course.id).subscribe({
      next: () => this.loadCourses()
    });
  }

  getStatusClass(status: string): string {
    const classes: Record<string, string> = {
      'PUBLISHED': 'badge-success',
      'DRAFT': 'badge-warning',
      'ARCHIVED': 'badge-danger'
    };
    return classes[status] || 'badge';
  }
}
