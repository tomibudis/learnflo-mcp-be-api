import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { EnrollmentResponseDto } from './dto/enrollment-response.dto';

/**
 * Service for managing enrollments in the LearnFlo platform
 */
@Injectable()
export class EnrollmentsService {
  private enrollments: any[] = [];

  /**
   * Creates a new enrollment
   */
  async createEnrollment(
    userId: string,
    createEnrollmentDto: CreateEnrollmentDto,
  ): Promise<EnrollmentResponseDto> {
    // Check if user is already enrolled
    const existingEnrollment = this.enrollments.find(
      (enrollment) =>
        enrollment.userId === userId &&
        enrollment.courseId === createEnrollmentDto.courseId,
    );

    if (existingEnrollment) {
      throw new ConflictException('User is already enrolled in this course');
    }

    // TODO: Validate course exists and is published
    // TODO: Validate payment if course is paid
    // TODO: Check course capacity limits

    const enrollment = {
      id: this.generateId(),
      userId,
      courseId: createEnrollmentDto.courseId,
      courseTitle: 'Sample Course Title', // Would be fetched from course service
      instructorId: 'sample-instructor-id', // Would be fetched from course service
      instructorName: 'Sample Instructor', // Would be fetched from user service
      status: 'active' as const,
      enrolledAt: new Date(),
      completedAt: undefined,
      lastAccessedAt: new Date(),
      progressPercentage: 0,
      totalLessons: 0, // Would be fetched from course service
      completedLessons: 0,
      totalTimeSpent: 0,
      paymentAmount: 0, // Would be calculated based on course price
      paymentCurrency: 'USD',
      paymentStatus: 'completed' as const, // Would be validated from payment service
    };

    this.enrollments.push(enrollment);
    return this.mapToResponseDto(enrollment);
  }

  /**
   * Retrieves all enrollments for a user
   */
  async findEnrollmentsByUser(
    userId: string,
  ): Promise<EnrollmentResponseDto[]> {
    const userEnrollments = this.enrollments.filter(
      (enrollment) => enrollment.userId === userId,
    );
    return userEnrollments.map((enrollment) =>
      this.mapToResponseDto(enrollment),
    );
  }

  /**
   * Retrieves all enrollments for a course
   */
  async findEnrollmentsByCourse(
    courseId: string,
  ): Promise<EnrollmentResponseDto[]> {
    const courseEnrollments = this.enrollments.filter(
      (enrollment) => enrollment.courseId === courseId,
    );
    return courseEnrollments.map((enrollment) =>
      this.mapToResponseDto(enrollment),
    );
  }

  /**
   * Retrieves a specific enrollment by ID
   */
  async findEnrollmentById(
    enrollmentId: string,
  ): Promise<EnrollmentResponseDto> {
    const enrollment = this.enrollments.find((e) => e.id === enrollmentId);
    if (!enrollment) {
      throw new NotFoundException(
        `Enrollment with ID ${enrollmentId} not found`,
      );
    }
    return this.mapToResponseDto(enrollment);
  }

  /**
   * Checks if a user is enrolled in a course
   */
  async isUserEnrolled(userId: string, courseId: string): Promise<boolean> {
    return this.enrollments.some(
      (enrollment) =>
        enrollment.userId === userId &&
        enrollment.courseId === courseId &&
        enrollment.status === 'active',
    );
  }

  /**
   * Updates enrollment progress
   */
  async updateProgress(
    enrollmentId: string,
    completedLessons: number,
    totalTimeSpent: number,
  ): Promise<EnrollmentResponseDto> {
    const enrollmentIndex = this.enrollments.findIndex(
      (e) => e.id === enrollmentId,
    );
    if (enrollmentIndex === -1) {
      throw new NotFoundException(
        `Enrollment with ID ${enrollmentId} not found`,
      );
    }

    const enrollment = this.enrollments[enrollmentIndex];
    enrollment.completedLessons = completedLessons;
    enrollment.totalTimeSpent = totalTimeSpent;
    enrollment.lastAccessedAt = new Date();

    // Calculate progress percentage
    if (enrollment.totalLessons > 0) {
      enrollment.progressPercentage = Math.round(
        (completedLessons / enrollment.totalLessons) * 100,
      );
    }

    // Mark as completed if all lessons are done
    if (
      enrollment.progressPercentage >= 100 &&
      enrollment.status === 'active'
    ) {
      enrollment.status = 'completed';
      enrollment.completedAt = new Date();
    }

    this.enrollments[enrollmentIndex] = enrollment;
    return this.mapToResponseDto(enrollment);
  }

  /**
   * Cancels an enrollment
   */
  async cancelEnrollment(
    enrollmentId: string,
    userId: string,
  ): Promise<EnrollmentResponseDto> {
    const enrollmentIndex = this.enrollments.findIndex(
      (e) => e.id === enrollmentId,
    );
    if (enrollmentIndex === -1) {
      throw new NotFoundException(
        `Enrollment with ID ${enrollmentId} not found`,
      );
    }

    const enrollment = this.enrollments[enrollmentIndex];
    if (enrollment.userId !== userId) {
      throw new BadRequestException('You can only cancel your own enrollments');
    }

    if (enrollment.status !== 'active') {
      throw new BadRequestException('Only active enrollments can be cancelled');
    }

    enrollment.status = 'cancelled';
    this.enrollments[enrollmentIndex] = enrollment;

    return this.mapToResponseDto(enrollment);
  }

  /**
   * Refunds an enrollment
   */
  async refundEnrollment(enrollmentId: string): Promise<EnrollmentResponseDto> {
    const enrollmentIndex = this.enrollments.findIndex(
      (e) => e.id === enrollmentId,
    );
    if (enrollmentIndex === -1) {
      throw new NotFoundException(
        `Enrollment with ID ${enrollmentId} not found`,
      );
    }

    const enrollment = this.enrollments[enrollmentIndex];
    if (enrollment.status === 'refunded') {
      throw new BadRequestException('Enrollment has already been refunded');
    }

    // TODO: Process refund through payment service
    enrollment.status = 'refunded';
    enrollment.paymentStatus = 'refunded';
    this.enrollments[enrollmentIndex] = enrollment;

    return this.mapToResponseDto(enrollment);
  }

  /**
   * Gets enrollment statistics for a course
   */
  async getCourseEnrollmentStats(courseId: string): Promise<{
    totalEnrollments: number;
    activeEnrollments: number;
    completedEnrollments: number;
    averageProgress: number;
    averageCompletionTime: number;
  }> {
    const courseEnrollments = this.enrollments.filter(
      (e) => e.courseId === courseId,
    );

    if (courseEnrollments.length === 0) {
      return {
        totalEnrollments: 0,
        activeEnrollments: 0,
        completedEnrollments: 0,
        averageProgress: 0,
        averageCompletionTime: 0,
      };
    }

    const totalEnrollments = courseEnrollments.length;
    const activeEnrollments = courseEnrollments.filter(
      (e) => e.status === 'active',
    ).length;
    const completedEnrollments = courseEnrollments.filter(
      (e) => e.status === 'completed',
    ).length;

    const averageProgress =
      courseEnrollments.reduce((sum, e) => sum + e.progressPercentage, 0) /
      totalEnrollments;

    const completedEnrollmentsWithTime = courseEnrollments.filter(
      (e) => e.completedAt && e.enrolledAt,
    );
    const averageCompletionTime =
      completedEnrollmentsWithTime.length > 0
        ? completedEnrollmentsWithTime.reduce((sum, e) => {
            const completionTime =
              e.completedAt!.getTime() - e.enrolledAt.getTime();
            return sum + completionTime;
          }, 0) / completedEnrollmentsWithTime.length
        : 0;

    return {
      totalEnrollments,
      activeEnrollments,
      completedEnrollments,
      averageProgress: Math.round(averageProgress),
      averageCompletionTime: Math.round(
        averageCompletionTime / (1000 * 60 * 60 * 24),
      ), // Convert to days
    };
  }

  /**
   * Maps enrollment to response DTO
   */
  private mapToResponseDto(enrollment: any): EnrollmentResponseDto {
    return {
      id: enrollment.id,
      userId: enrollment.userId,
      courseId: enrollment.courseId,
      courseTitle: enrollment.courseTitle,
      instructorId: enrollment.instructorId,
      instructorName: enrollment.instructorName,
      status: enrollment.status,
      enrolledAt: enrollment.enrolledAt,
      completedAt: enrollment.completedAt,
      lastAccessedAt: enrollment.lastAccessedAt,
      progressPercentage: enrollment.progressPercentage,
      totalLessons: enrollment.totalLessons,
      completedLessons: enrollment.completedLessons,
      totalTimeSpent: enrollment.totalTimeSpent,
      paymentAmount: enrollment.paymentAmount,
      paymentCurrency: enrollment.paymentCurrency,
      paymentStatus: enrollment.paymentStatus,
    };
  }

  /**
   * Generates a unique ID
   */
  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
