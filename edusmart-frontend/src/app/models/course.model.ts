export enum CourseStatus {
    DRAFT = 'DRAFT',
    PUBLISHED = 'PUBLISHED',
    ARCHIVED = 'ARCHIVED'
}

export interface Course {
    id: number;
    title: string;
    description?: string;
    instructorId: number;
    instructorName: string;
    status: CourseStatus;
    createdAt: string;
}

export interface CreateCourseRequest {
    title: string;
    description?: string;
}
