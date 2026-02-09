export enum EnrollmentStatus {
    PENDING = 'PENDING',
    ACTIVE = 'ACTIVE',
    COMPLETED = 'COMPLETED',
    DROPPED = 'DROPPED'
}

export interface Enrollment {
    id: number;
    studentId: number;
    studentName: string;
    courseId: number;
    courseTitle: string;
    enrollmentDate: string;
    status: EnrollmentStatus;
}
