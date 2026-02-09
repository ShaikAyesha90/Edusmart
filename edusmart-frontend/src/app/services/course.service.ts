import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse, Course, CreateCourseRequest } from '../models';

@Injectable({
    providedIn: 'root'
})
export class CourseService {
    private apiUrl = `${environment.apiUrl}/courses`;

    constructor(private http: HttpClient) { }

    getAllCourses(): Observable<ApiResponse<Course[]>> {
        return this.http.get<ApiResponse<Course[]>>(this.apiUrl);
    }

    getPublishedCourses(): Observable<ApiResponse<Course[]>> {
        return this.http.get<ApiResponse<Course[]>>(`${this.apiUrl}/published`);
    }

    getCourseById(id: number): Observable<ApiResponse<Course>> {
        return this.http.get<ApiResponse<Course>>(`${this.apiUrl}/${id}`);
    }

    getMyCourses(): Observable<ApiResponse<Course[]>> {
        return this.http.get<ApiResponse<Course[]>>(`${this.apiUrl}/my-courses`);
    }

    getCoursesByInstructor(instructorId: number): Observable<ApiResponse<Course[]>> {
        return this.http.get<ApiResponse<Course[]>>(`${this.apiUrl}/instructor/${instructorId}`);
    }

    searchCourses(title: string): Observable<ApiResponse<Course[]>> {
        return this.http.get<ApiResponse<Course[]>>(`${this.apiUrl}/search?title=${title}`);
    }

    createCourse(course: CreateCourseRequest): Observable<ApiResponse<Course>> {
        return this.http.post<ApiResponse<Course>>(this.apiUrl, course);
    }

    updateCourse(id: number, course: Partial<Course>): Observable<ApiResponse<Course>> {
        return this.http.put<ApiResponse<Course>>(`${this.apiUrl}/${id}`, course);
    }

    publishCourse(id: number): Observable<ApiResponse<Course>> {
        return this.http.put<ApiResponse<Course>>(`${this.apiUrl}/${id}/publish`, {});
    }

    deleteCourse(id: number): Observable<ApiResponse<void>> {
        return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
    }
}
