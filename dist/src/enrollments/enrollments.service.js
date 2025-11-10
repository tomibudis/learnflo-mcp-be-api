"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnrollmentsService = void 0;
const common_1 = require("@nestjs/common");
let EnrollmentsService = class EnrollmentsService {
    constructor() {
        this.enrollments = [];
    }
    async createEnrollment(userId, createEnrollmentDto) {
        const existingEnrollment = this.enrollments.find((enrollment) => enrollment.userId === userId &&
            enrollment.courseId === createEnrollmentDto.courseId);
        if (existingEnrollment) {
            throw new common_1.ConflictException('User is already enrolled in this course');
        }
        const enrollment = {
            id: this.generateId(),
            userId,
            courseId: createEnrollmentDto.courseId,
            courseTitle: 'Sample Course Title',
            instructorId: 'sample-instructor-id',
            instructorName: 'Sample Instructor',
            status: 'active',
            enrolledAt: new Date(),
            completedAt: undefined,
            lastAccessedAt: new Date(),
            progressPercentage: 0,
            totalLessons: 0,
            completedLessons: 0,
            totalTimeSpent: 0,
            paymentAmount: 0,
            paymentCurrency: 'USD',
            paymentStatus: 'completed',
        };
        this.enrollments.push(enrollment);
        return this.mapToResponseDto(enrollment);
    }
    async findEnrollmentsByUser(userId) {
        const userEnrollments = this.enrollments.filter((enrollment) => enrollment.userId === userId);
        return userEnrollments.map((enrollment) => this.mapToResponseDto(enrollment));
    }
    async findEnrollmentsByCourse(courseId) {
        const courseEnrollments = this.enrollments.filter((enrollment) => enrollment.courseId === courseId);
        return courseEnrollments.map((enrollment) => this.mapToResponseDto(enrollment));
    }
    async findEnrollmentById(enrollmentId) {
        const enrollment = this.enrollments.find((e) => e.id === enrollmentId);
        if (!enrollment) {
            throw new common_1.NotFoundException(`Enrollment with ID ${enrollmentId} not found`);
        }
        return this.mapToResponseDto(enrollment);
    }
    async isUserEnrolled(userId, courseId) {
        return this.enrollments.some((enrollment) => enrollment.userId === userId &&
            enrollment.courseId === courseId &&
            enrollment.status === 'active');
    }
    async updateProgress(enrollmentId, completedLessons, totalTimeSpent) {
        const enrollmentIndex = this.enrollments.findIndex((e) => e.id === enrollmentId);
        if (enrollmentIndex === -1) {
            throw new common_1.NotFoundException(`Enrollment with ID ${enrollmentId} not found`);
        }
        const enrollment = this.enrollments[enrollmentIndex];
        enrollment.completedLessons = completedLessons;
        enrollment.totalTimeSpent = totalTimeSpent;
        enrollment.lastAccessedAt = new Date();
        if (enrollment.totalLessons > 0) {
            enrollment.progressPercentage = Math.round((completedLessons / enrollment.totalLessons) * 100);
        }
        if (enrollment.progressPercentage >= 100 &&
            enrollment.status === 'active') {
            enrollment.status = 'completed';
            enrollment.completedAt = new Date();
        }
        this.enrollments[enrollmentIndex] = enrollment;
        return this.mapToResponseDto(enrollment);
    }
    async cancelEnrollment(enrollmentId, userId) {
        const enrollmentIndex = this.enrollments.findIndex((e) => e.id === enrollmentId);
        if (enrollmentIndex === -1) {
            throw new common_1.NotFoundException(`Enrollment with ID ${enrollmentId} not found`);
        }
        const enrollment = this.enrollments[enrollmentIndex];
        if (enrollment.userId !== userId) {
            throw new common_1.BadRequestException('You can only cancel your own enrollments');
        }
        if (enrollment.status !== 'active') {
            throw new common_1.BadRequestException('Only active enrollments can be cancelled');
        }
        enrollment.status = 'cancelled';
        this.enrollments[enrollmentIndex] = enrollment;
        return this.mapToResponseDto(enrollment);
    }
    async refundEnrollment(enrollmentId) {
        const enrollmentIndex = this.enrollments.findIndex((e) => e.id === enrollmentId);
        if (enrollmentIndex === -1) {
            throw new common_1.NotFoundException(`Enrollment with ID ${enrollmentId} not found`);
        }
        const enrollment = this.enrollments[enrollmentIndex];
        if (enrollment.status === 'refunded') {
            throw new common_1.BadRequestException('Enrollment has already been refunded');
        }
        enrollment.status = 'refunded';
        enrollment.paymentStatus = 'refunded';
        this.enrollments[enrollmentIndex] = enrollment;
        return this.mapToResponseDto(enrollment);
    }
    async getCourseEnrollmentStats(courseId) {
        const courseEnrollments = this.enrollments.filter((e) => e.courseId === courseId);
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
        const activeEnrollments = courseEnrollments.filter((e) => e.status === 'active').length;
        const completedEnrollments = courseEnrollments.filter((e) => e.status === 'completed').length;
        const averageProgress = courseEnrollments.reduce((sum, e) => sum + e.progressPercentage, 0) /
            totalEnrollments;
        const completedEnrollmentsWithTime = courseEnrollments.filter((e) => e.completedAt && e.enrolledAt);
        const averageCompletionTime = completedEnrollmentsWithTime.length > 0
            ? completedEnrollmentsWithTime.reduce((sum, e) => {
                const completionTime = e.completedAt.getTime() - e.enrolledAt.getTime();
                return sum + completionTime;
            }, 0) / completedEnrollmentsWithTime.length
            : 0;
        return {
            totalEnrollments,
            activeEnrollments,
            completedEnrollments,
            averageProgress: Math.round(averageProgress),
            averageCompletionTime: Math.round(averageCompletionTime / (1000 * 60 * 60 * 24)),
        };
    }
    mapToResponseDto(enrollment) {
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
    generateId() {
        return Math.random().toString(36).substr(2, 9);
    }
};
exports.EnrollmentsService = EnrollmentsService;
exports.EnrollmentsService = EnrollmentsService = __decorate([
    (0, common_1.Injectable)()
], EnrollmentsService);
//# sourceMappingURL=enrollments.service.js.map