export enum AssessmentType {
    QUIZ = 'QUIZ',
    EXAM = 'EXAM',
    ASSIGNMENT = 'ASSIGNMENT'
}

export enum AssessmentStatus {
    DRAFT = 'DRAFT',
    PUBLISHED = 'PUBLISHED',
    CLOSED = 'CLOSED'
}

export interface Assessment {
    id: number;
    title: string;
    description?: string;
    courseId: number;
    courseTitle: string;
    type: AssessmentType;
    maxScore: number;
    dueDate?: string;
    status: AssessmentStatus;
    createdAt: string;
}

export interface Grade {
    id: number;
    studentId: number;
    studentName: string;
    assessmentId: number;
    assessmentTitle: string;
    score: number;
    maxScore: number;
    feedback?: string;
    gradedAt: string;
    gradedById?: number;
    gradedByName?: string;
}
