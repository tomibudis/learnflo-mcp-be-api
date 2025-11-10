import { EnrollmentsService } from './enrollments.service';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { EnrollmentResponseDto } from './dto/enrollment-response.dto';
export declare class EnrollmentsController {
    private readonly enrollmentsService;
    constructor(enrollmentsService: EnrollmentsService);
    createEnrollment(req: any, createEnrollmentDto: CreateEnrollmentDto): Promise<EnrollmentResponseDto>;
    getMyEnrollments(req: any): Promise<EnrollmentResponseDto[]>;
    findEnrollmentById(id: string): Promise<EnrollmentResponseDto>;
    checkEnrollment(req: any, courseId: string): Promise<{
        isEnrolled: boolean;
    }>;
    updateProgress(id: string, progressData: {
        completedLessons: number;
        totalTimeSpent: number;
    }): Promise<EnrollmentResponseDto>;
    cancelEnrollment(req: any, id: string): Promise<void>;
    refundEnrollment(id: string): Promise<EnrollmentResponseDto>;
    getCourseEnrollmentStats(courseId: string): Promise<{
        totalEnrollments: number;
        activeEnrollments: number;
        completedEnrollments: number;
        averageProgress: number;
        averageCompletionTime: number;
    }>;
    testEndpoint(): Promise<{
        message: string;
        timestamp: Date;
    }>;
}
