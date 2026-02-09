import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { ApiResponse, AuthResponse, LoginRequest, RegisterRequest, User, Role } from '../models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = environment.apiUrl;
    private currentUserSubject = new BehaviorSubject<AuthResponse | null>(null);
    public currentUser$ = this.currentUserSubject.asObservable();

    constructor(private http: HttpClient, private router: Router) {
        const stored = localStorage.getItem('currentUser');
        if (stored) {
            this.currentUserSubject.next(JSON.parse(stored));
        }
    }

    get currentUser(): AuthResponse | null {
        return this.currentUserSubject.value;
    }

    get isLoggedIn(): boolean {
        return !!this.currentUser?.token;
    }

    get token(): string | null {
        return this.currentUser?.token || null;
    }

    get userRole(): Role | null {
        return this.currentUser?.role || null;
    }

    login(credentials: LoginRequest): Observable<ApiResponse<AuthResponse>> {
        return this.http.post<ApiResponse<AuthResponse>>(`${this.apiUrl}/auth/login`, credentials)
            .pipe(
                tap(response => {
                    if (response.success && response.data) {
                        localStorage.setItem('currentUser', JSON.stringify(response.data));
                        this.currentUserSubject.next(response.data);
                    }
                })
            );
    }

    register(data: RegisterRequest): Observable<ApiResponse<AuthResponse>> {
        return this.http.post<ApiResponse<AuthResponse>>(`${this.apiUrl}/auth/register`, data)
            .pipe(
                tap(response => {
                    if (response.success && response.data) {
                        localStorage.setItem('currentUser', JSON.stringify(response.data));
                        this.currentUserSubject.next(response.data);
                    }
                })
            );
    }

    logout(): void {
        localStorage.removeItem('currentUser');
        this.currentUserSubject.next(null);
        this.router.navigate(['/login']);
    }

    hasRole(role: Role): boolean {
        return this.currentUser?.role === role;
    }

    hasAnyRole(roles: Role[]): boolean {
        return roles.includes(this.currentUser?.role as Role);
    }
}
