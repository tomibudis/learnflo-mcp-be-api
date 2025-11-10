"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnrollmentsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const enrollments_service_1 = require("./enrollments.service");
const create_enrollment_dto_1 = require("./dto/create-enrollment.dto");
const enrollment_response_dto_1 = require("./dto/enrollment-response.dto");
let EnrollmentsController = class EnrollmentsController {
    constructor(enrollmentsService) {
        this.enrollmentsService = enrollmentsService;
    }
    async createEnrollment(req, createEnrollmentDto) {
        const userId = req.user?.id || 'temp-user-id';
        return this.enrollmentsService.createEnrollment(userId, createEnrollmentDto);
    }
    async getMyEnrollments(req) {
        const userId = req.user?.id || 'temp-user-id';
        return this.enrollmentsService.findEnrollmentsByUser(userId);
    }
    async findEnrollmentById(id) {
        return this.enrollmentsService.findEnrollmentById(id);
    }
    async checkEnrollment(req, courseId) {
        const userId = req.user?.id || 'temp-user-id';
        const isEnrolled = await this.enrollmentsService.isUserEnrolled(userId, courseId);
        return { isEnrolled };
    }
    async updateProgress(id, progressData) {
        return this.enrollmentsService.updateProgress(id, progressData.completedLessons, progressData.totalTimeSpent);
    }
    async cancelEnrollment(req, id) {
        const userId = req.user?.id || 'temp-user-id';
        await this.enrollmentsService.cancelEnrollment(id, userId);
    }
    async refundEnrollment(id) {
        return this.enrollmentsService.refundEnrollment(id);
    }
    async getCourseEnrollmentStats(courseId) {
        return this.enrollmentsService.getCourseEnrollmentStats(courseId);
    }
    async testEndpoint() {
        return {
            message: 'Enrollments service is running',
            timestamp: new Date(),
        };
    }
};
exports.EnrollmentsController = EnrollmentsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Enroll in a course' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Enrollment created successfully',
        type: enrollment_response_dto_1.EnrollmentResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'Already enrolled' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_enrollment_dto_1.CreateEnrollmentDto]),
    __metadata("design:returntype", Promise)
], EnrollmentsController.prototype, "createEnrollment", null);
__decorate([
    (0, common_1.Get)('my-enrollments'),
    (0, swagger_1.ApiOperation)({ summary: 'Get current user enrollments' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Enrollments retrieved successfully',
        type: [enrollment_response_dto_1.EnrollmentResponseDto],
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EnrollmentsController.prototype, "getMyEnrollments", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get enrollment by ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Enrollment retrieved successfully',
        type: enrollment_response_dto_1.EnrollmentResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Enrollment not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EnrollmentsController.prototype, "findEnrollmentById", null);
__decorate([
    (0, common_1.Get)('check/:courseId'),
    (0, swagger_1.ApiOperation)({ summary: 'Check if user is enrolled in a course' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Enrollment status checked',
        schema: {
            type: 'object',
            properties: {
                isEnrolled: { type: 'boolean' },
            },
        },
    }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('courseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], EnrollmentsController.prototype, "checkEnrollment", null);
__decorate([
    (0, common_1.Post)(':id/progress'),
    (0, swagger_1.ApiOperation)({ summary: 'Update enrollment progress' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Progress updated successfully',
        type: enrollment_response_dto_1.EnrollmentResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Enrollment not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], EnrollmentsController.prototype, "updateProgress", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: 'Cancel enrollment' }),
    (0, swagger_1.ApiResponse)({
        status: 204,
        description: 'Enrollment cancelled successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Enrollment not found' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], EnrollmentsController.prototype, "cancelEnrollment", null);
__decorate([
    (0, common_1.Post)(':id/refund'),
    (0, swagger_1.ApiOperation)({ summary: 'Refund enrollment' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Enrollment refunded successfully',
        type: enrollment_response_dto_1.EnrollmentResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Enrollment not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EnrollmentsController.prototype, "refundEnrollment", null);
__decorate([
    (0, common_1.Get)('course/:courseId/stats'),
    (0, swagger_1.ApiOperation)({ summary: 'Get course enrollment statistics' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Statistics retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                totalEnrollments: { type: 'number' },
                activeEnrollments: { type: 'number' },
                completedEnrollments: { type: 'number' },
                averageProgress: { type: 'number' },
                averageCompletionTime: { type: 'number' },
            },
        },
    }),
    __param(0, (0, common_1.Param)('courseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EnrollmentsController.prototype, "getCourseEnrollmentStats", null);
__decorate([
    (0, common_1.Get)('admin/test'),
    (0, swagger_1.ApiOperation)({ summary: 'Admin test endpoint' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Test successful' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EnrollmentsController.prototype, "testEndpoint", null);
exports.EnrollmentsController = EnrollmentsController = __decorate([
    (0, swagger_1.ApiTags)('enrollments'),
    (0, common_1.Controller)('enrollments'),
    __metadata("design:paramtypes", [enrollments_service_1.EnrollmentsService])
], EnrollmentsController);
//# sourceMappingURL=enrollments.controller.js.map