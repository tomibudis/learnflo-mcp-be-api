export declare class EnrollmentResponseDto {
    id: string;
    userId: string;
    courseId: string;
    courseTitle: string;
    instructorId: string;
    instructorName: string;
    status: 'active' | 'completed' | 'cancelled' | 'refunded';
    enrolledAt: Date;
    completedAt?: Date;
    lastAccessedAt?: Date;
    progressPercentage: number;
    totalLessons: number;
    completedLessons: number;
    totalTimeSpent: number;
    paymentAmount?: number;
    paymentCurrency?: string;
    paymentStatus?: 'pending' | 'completed' | 'failed' | 'refunded';
}
