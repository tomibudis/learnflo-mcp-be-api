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
exports.CourseResponseDto = exports.ModuleResponseDto = exports.LessonResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class LessonResponseDto {
}
exports.LessonResponseDto = LessonResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Lesson ID' }),
    __metadata("design:type", String)
], LessonResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Lesson title' }),
    __metadata("design:type", String)
], LessonResponseDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Video URL for the lesson' }),
    __metadata("design:type", String)
], LessonResponseDto.prototype, "videoUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Duration of the lesson in seconds' }),
    __metadata("design:type", Number)
], LessonResponseDto.prototype, "duration", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order index of the lesson within the course' }),
    __metadata("design:type", Number)
], LessonResponseDto.prototype, "orderIndex", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether this lesson is available as preview' }),
    __metadata("design:type", Boolean)
], LessonResponseDto.prototype, "isPreview", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Lesson creation date' }),
    __metadata("design:type", Date)
], LessonResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Lesson last update date' }),
    __metadata("design:type", Date)
], LessonResponseDto.prototype, "updatedAt", void 0);
class ModuleResponseDto {
}
exports.ModuleResponseDto = ModuleResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Module ID' }),
    __metadata("design:type", String)
], ModuleResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Module title' }),
    __metadata("design:type", String)
], ModuleResponseDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Module description' }),
    __metadata("design:type", String)
], ModuleResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Lessons in this module' }),
    __metadata("design:type", Array)
], ModuleResponseDto.prototype, "lessons", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Module creation date' }),
    __metadata("design:type", Date)
], ModuleResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Module last update date' }),
    __metadata("design:type", Date)
], ModuleResponseDto.prototype, "updatedAt", void 0);
class CourseResponseDto {
}
exports.CourseResponseDto = CourseResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Course ID' }),
    __metadata("design:type", String)
], CourseResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Course title' }),
    __metadata("design:type", String)
], CourseResponseDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Course description' }),
    __metadata("design:type", String)
], CourseResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Course price in cents' }),
    __metadata("design:type", Number)
], CourseResponseDto.prototype, "price", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Course thumbnail URL' }),
    __metadata("design:type", String)
], CourseResponseDto.prototype, "thumbnailUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Course trailer video URL' }),
    __metadata("design:type", String)
], CourseResponseDto.prototype, "trailerUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Course categories/tags' }),
    __metadata("design:type", Array)
], CourseResponseDto.prototype, "categories", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Course difficulty level' }),
    __metadata("design:type", String)
], CourseResponseDto.prototype, "difficulty", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Maximum number of students allowed' }),
    __metadata("design:type", Number)
], CourseResponseDto.prototype, "maxStudents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the course is published' }),
    __metadata("design:type", Boolean)
], CourseResponseDto.prototype, "isPublished", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Course curriculum with modules and lessons' }),
    __metadata("design:type", Array)
], CourseResponseDto.prototype, "curriculum", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Instructor ID' }),
    __metadata("design:type", String)
], CourseResponseDto.prototype, "instructorId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Instructor name' }),
    __metadata("design:type", String)
], CourseResponseDto.prototype, "instructorName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Instructor avatar URL' }),
    __metadata("design:type", String)
], CourseResponseDto.prototype, "instructorAvatar", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total number of lessons' }),
    __metadata("design:type", Number)
], CourseResponseDto.prototype, "totalLessons", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total duration in seconds' }),
    __metadata("design:type", Number)
], CourseResponseDto.prototype, "totalDuration", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of enrolled students' }),
    __metadata("design:type", Number)
], CourseResponseDto.prototype, "enrolledStudents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Average rating' }),
    __metadata("design:type", Number)
], CourseResponseDto.prototype, "averageRating", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Number of reviews' }),
    __metadata("design:type", Number)
], CourseResponseDto.prototype, "reviewCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Course creation date' }),
    __metadata("design:type", Date)
], CourseResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Course last update date' }),
    __metadata("design:type", Date)
], CourseResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=course-response.dto.js.map