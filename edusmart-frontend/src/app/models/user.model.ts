export enum Role {
    STUDENT = 'STUDENT',
    INSTRUCTOR = 'INSTRUCTOR',
    ADMIN = 'ADMIN'
}

export enum UserStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
    SUSPENDED = 'SUSPENDED'
}

export interface User {
    id: number;
    name: string;
    email: string;
    role: Role;
    contactInfo?: string;
    status: UserStatus;
    createdAt: string;
}

export interface AuthResponse {
    token: string;
    type: string;
    id: number;
    name: string;
    email: string;
    role: Role;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    role: Role;
    contactInfo?: string;
}
