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
exports.VideoAnalysisResponseDto = exports.VideoAnalysisRequestDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class VideoAnalysisRequestDto {
    constructor() {
        this.language = 'en';
    }
}
exports.VideoAnalysisRequestDto = VideoAnalysisRequestDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Video URL to analyze' }),
    (0, class_validator_1.IsUrl)(),
    __metadata("design:type", String)
], VideoAnalysisRequestDto.prototype, "videoUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Video metadata' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], VideoAnalysisRequestDto.prototype, "videoMetadata", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Language for description generation' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VideoAnalysisRequestDto.prototype, "language", void 0);
class VideoAnalysisResponseDto {
}
exports.VideoAnalysisResponseDto = VideoAnalysisResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Generated descriptions' }),
    __metadata("design:type", Array)
], VideoAnalysisResponseDto.prototype, "descriptions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Suggested tags' }),
    __metadata("design:type", Array)
], VideoAnalysisResponseDto.prototype, "suggestedTags", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Estimated duration in seconds' }),
    __metadata("design:type", Number)
], VideoAnalysisResponseDto.prototype, "estimatedDuration", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Content summary' }),
    __metadata("design:type", String)
], VideoAnalysisResponseDto.prototype, "contentSummary", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Suggested title' }),
    __metadata("design:type", String)
], VideoAnalysisResponseDto.prototype, "suggestedTitle", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Suggested categories' }),
    __metadata("design:type", Array)
], VideoAnalysisResponseDto.prototype, "suggestedCategories", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Difficulty level suggestion' }),
    __metadata("design:type", String)
], VideoAnalysisResponseDto.prototype, "suggestedDifficulty", void 0);
//# sourceMappingURL=video-analysis.dto.js.map