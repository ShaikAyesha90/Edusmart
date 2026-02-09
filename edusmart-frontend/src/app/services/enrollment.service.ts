import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse, Enrollment, EnrollmentStatus } from '../models';

@Injectable({
    providedIn: 'root'
})
export class EnrollmentService {
    private apiUrl = `${environment.apiUrl}/enrollments`;

    constructor(private http: HttpClient) { }

    enrollInCourse(courseId: number): Observable<ApiResponse<Enrollment>> {
        return this.http.post<ApiResponse<Enrollment>>(`${this.apiUrl}?courseId=${courseId}`, {});
    }

    getMyEnrollments(): Observable<ApiResponse<Enrollment[]>> {
        return this.http.get<ApiResponse<Enrollment[]>>(`${this.apiUrl}/my-enrollments`);
    }

    getStudentEnrollments(studentId: number): Observable<ApiResponse<Enrollment[]>> {
        return this.http.get<ApiResponse<Enrollment[]>>(`${this.apiUrl}/student/${studentId}`);
    }

    getCourseEnrollments(courseId: number): Observable<ApiResponse<Enrollment[]>> {
        return this.http.get<ApiResponse<Enrollment[]>>(`${this.apiUrl}/course/${courseId}`);
    }

    updateEnrollmentStatus(id: number, status: EnrollmentStatus): Observable<ApiResponse<Enrollment>> {
        return this.http.put<ApiResponse<Enrollment>>(`${this.apiUrl}/${id}/status?status=${status}`, {});
    }

    cancelEnrollment(id: number): Observable<ApiResponse<void>> {
        return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
    }
}
