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
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnrollmentResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class EnrollmentResponseDto {
}
exports.EnrollmentResponseDto = EnrollmentResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Enrollment ID' }),
    __metadata("design:type", String)
], EnrollmentResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User ID' }),
    __metadata("design:type", String)
], EnrollmentResponseDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Course ID' }),
    __metadata("design:type", String)
], EnrollmentResponseDto.prototype, "courseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Course title' }),
    __metadata("design:type", String)
], EnrollmentResponseDto.prototype, "courseTitle", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Instructor ID' }),
    __metadata("design:type", String)
], EnrollmentResponseDto.prototype, "instructorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Instructor name' }),
    __metadata("design:type", String)
], EnrollmentResponseDto.prototype, "instructorName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Enrollment status' }),
    __metadata("design:type", String)
], EnrollmentResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Enrollment date' }),
    __metadata("design:type", Date)
], EnrollmentResponseDto.prototype, "enrolledAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Completion date' }),
    __metadata("design:type", Date)
], EnrollmentResponseDto.prototype, "completedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Last accessed date' }),
    __metadata("design:type", Date)
], EnrollmentResponseDto.prototype, "lastAccessedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Progress percentage (0-100)' }),
    __metadata("design:type", Number)
], EnrollmentResponseDto.prototype, "progressPercentage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total lessons in course' }),
    __metadata("design:type", Number)
], EnrollmentResponseDto.prototype, "totalLessons", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Completed lessons count' }),
    __metadata("design:type", Number)
], EnrollmentResponseDto.prototype, "completedLessons", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total time spent in seconds' }),
    __metadata("design:type", Number)
], EnrollmentResponseDto.prototype, "totalTimeSpent", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Payment amount in cents' }),
    __metadata("design:type", Number)
], EnrollmentResponseDto.prototype, "paymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Payment currency' }),
    __metadata("design:type", String)
], EnrollmentResponseDto.prototype, "paymentCurrency", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Payment status' }),
    __metadata("design:type", String)
], EnrollmentResponseDto.prototype, "paymentStatus", void 0);
//# sourceMappingURL=enrollment-response.dto.js.map