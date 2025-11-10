import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { EnrollmentResponseDto } from './dto/enrollment-response.dto';
export declare class EnrollmentsService {
    private enrollments;
    createEnrollment(userId: string, createEnrollmentDto: CreateEnrollmentDto): Promise<EnrollmentResponseDto>;
    findEnrollmentsByUser(userId: string): Promise<EnrollmentResponseDto[]>;
    findEnrollmentsByCourse(courseId: string): Promise<EnrollmentResponseDto[]>;
    findEnrollmentById(enrollmentId: string): Promise<EnrollmentResponseDto>;
    isUserEnrolled(userId: string, courseId: string): Promise<boolean>;
    updateProgress(enrollmentId: string, completedLessons: number, totalTimeSpent: number): Promise<EnrollmentResponseDto>;
    cancelEnrollment(enrollmentId: string, userId: string): Promise<EnrollmentResponseDto>;
    refundEnrollment(enrollmentId: string): Promise<EnrollmentResponseDto>;
    getCourseEnrollmentStats(courseId: string): Promise<{
        totalEnrollments: number;
        activeEnrollments: number;
        completedEnrollments: number;
        averageProgress: number;
        averageCompletionTime: number;
    }>;
    private mapToResponseDto;
    private generateId;
}
