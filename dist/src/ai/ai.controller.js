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
exports.AiController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ai_service_1 = require("./ai.service");
const video_analysis_dto_1 = require("./dto/video-analysis.dto");
let AiController = class AiController {
    constructor(aiService) {
        this.aiService = aiService;
    }
    async analyzeVideo(videoAnalysisRequest) {
        return this.aiService.analyzeVideo(videoAnalysisRequest);
    }
    async generateCourseDescription(request) {
        return this.aiService.generateCourseDescription(request.videoUrls, request.language);
    }
    async suggestTags(request) {
        return this.aiService.suggestTags(request.videoUrl, request.existingTags);
    }
    async suggestCourseTitle(request) {
        return this.aiService.suggestCourseTitle(request.videoUrls, request.language);
    }
    async suggestCategories(request) {
        return this.aiService.suggestCategories(request.videoUrls);
    }
    async determineDifficultyLevel(request) {
        return this.aiService.determineDifficultyLevel(request.videoUrls);
    }
    async testEndpoint() {
        return {
            message: 'AI service is running',
            timestamp: new Date(),
        };
    }
};
exports.AiController = AiController;
__decorate([
    (0, common_1.Post)('analyze-video'),
    (0, swagger_1.ApiOperation)({ summary: 'Analyze video content using AI' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Video analysis completed successfully',
        type: video_analysis_dto_1.VideoAnalysisResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request - invalid video URL' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [video_analysis_dto_1.VideoAnalysisRequestDto]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "analyzeVideo", null);
__decorate([
    (0, common_1.Post)('generate-description'),
    (0, swagger_1.ApiOperation)({ summary: 'Generate course description from videos' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Description generated successfully',
        schema: {
            type: 'array',
            items: { type: 'string' },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "generateCourseDescription", null);
__decorate([
    (0, common_1.Post)('suggest-tags'),
    (0, swagger_1.ApiOperation)({ summary: 'Suggest tags for video content' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Tags suggested successfully',
        schema: {
            type: 'array',
            items: { type: 'string' },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "suggestTags", null);
__decorate([
    (0, common_1.Post)('suggest-title'),
    (0, swagger_1.ApiOperation)({ summary: 'Suggest course title from videos' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Title suggested successfully',
        schema: {
            type: 'string',
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "suggestCourseTitle", null);
__decorate([
    (0, common_1.Post)('suggest-categories'),
    (0, swagger_1.ApiOperation)({ summary: 'Suggest course categories from videos' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Categories suggested successfully',
        schema: {
            type: 'array',
            items: { type: 'string' },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "suggestCategories", null);
__decorate([
    (0, common_1.Post)('determine-difficulty'),
    (0, swagger_1.ApiOperation)({ summary: 'Determine course difficulty level from videos' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Difficulty level determined successfully',
        schema: {
            type: 'string',
            enum: ['beginner', 'intermediate', 'advanced'],
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "determineDifficultyLevel", null);
__decorate([
    (0, common_1.Get)('admin/test'),
    (0, swagger_1.ApiOperation)({ summary: 'Admin test endpoint' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Test successful' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AiController.prototype, "testEndpoint", null);
exports.AiController = AiController = __decorate([
    (0, swagger_1.ApiTags)('ai'),
    (0, common_1.Controller)('ai'),
    __metadata("design:paramtypes", [ai_service_1.AiService])
], AiController);
//# sourceMappingURL=ai.controller.js.map