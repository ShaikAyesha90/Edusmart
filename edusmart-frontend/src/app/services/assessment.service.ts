import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse, Assessment, Grade } from '../models';

@Injectable({
    providedIn: 'root'
})
export class AssessmentService {
    private apiUrl = `${environment.apiUrl}/assessments`;

    constructor(private http: HttpClient) { }

    getCourseAssessments(courseId: number): Observable<ApiResponse<Assessment[]>> {
        return this.http.get<ApiResponse<Assessment[]>>(`${this.apiUrl}/course/${courseId}`);
    }

    getPublishedCourseAssessments(courseId: number): Observable<ApiResponse<Assessment[]>> {
        return this.http.get<ApiResponse<Assessment[]>>(`${this.apiUrl}/course/${courseId}/published`);
    }

    getAssessmentById(id: number): Observable<ApiResponse<Assessment>> {
        return this.http.get<ApiResponse<Assessment>>(`${this.apiUrl}/${id}`);
    }

    createAssessment(assessment: Partial<Assessment>): Observable<ApiResponse<Assessment>> {
        return this.http.post<ApiResponse<Assessment>>(this.apiUrl, assessment);
    }

    updateAssessment(id: number, assessment: Partial<Assessment>): Observable<ApiResponse<Assessment>> {
        return this.http.put<ApiResponse<Assessment>>(`${this.apiUrl}/${id}`, assessment);
    }

    publishAssessment(id: number): Observable<ApiResponse<Assessment>> {
        return this.http.put<ApiResponse<Assessment>>(`${this.apiUrl}/${id}/publish`, {});
    }

    deleteAssessment(id: number): Observable<ApiResponse<void>> {
        return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
    }
}

@Injectable({
    providedIn: 'root'
})
export class GradeService {
    private apiUrl = `${environment.apiUrl}/grades`;

    constructor(private http: HttpClient) { }

    getMyGrades(): Observable<ApiResponse<Grade[]>> {
        return this.http.get<ApiResponse<Grade[]>>(`${this.apiUrl}/my-grades`);
    }

    getStudentGrades(studentId: number): Observable<ApiResponse<Grade[]>> {
        return this.http.get<ApiResponse<Grade[]>>(`${this.apiUrl}/student/${studentId}`);
    }

    getAssessmentGrades(assessmentId: number): Observable<ApiResponse<Grade[]>> {
        return this.http.get<ApiResponse<Grade[]>>(`${this.apiUrl}/assessment/${assessmentId}`);
    }

    submitGrade(grade: Partial<Grade>): Observable<ApiResponse<Grade>> {
        return this.http.post<ApiResponse<Grade>>(this.apiUrl, grade);
    }

    updateGrade(id: number, grade: Partial<Grade>): Observable<ApiResponse<Grade>> {
        return this.http.put<ApiResponse<Grade>>(`${this.apiUrl}/${id}`, grade);
    }

    getStudentAverageScore(studentId: number): Observable<ApiResponse<number>> {
        return this.http.get<ApiResponse<number>>(`${this.apiUrl}/student/${studentId}/average`);
    }
}
