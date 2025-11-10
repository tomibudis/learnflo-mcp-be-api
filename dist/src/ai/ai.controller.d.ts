import { AiService } from './ai.service';
import { VideoAnalysisRequestDto, VideoAnalysisResponseDto } from './dto/video-analysis.dto';
export declare class AiController {
    private readonly aiService;
    constructor(aiService: AiService);
    analyzeVideo(videoAnalysisRequest: VideoAnalysisRequestDto): Promise<VideoAnalysisResponseDto>;
    generateCourseDescription(request: {
        videoUrls: string[];
        language?: string;
    }): Promise<string[]>;
    suggestTags(request: {
        videoUrl: string;
        existingTags?: string[];
    }): Promise<string[]>;
    suggestCourseTitle(request: {
        videoUrls: string[];
        language?: string;
    }): Promise<string>;
    suggestCategories(request: {
        videoUrls: string[];
    }): Promise<string[]>;
    determineDifficultyLevel(request: {
        videoUrls: string[];
    }): Promise<'beginner' | 'intermediate' | 'advanced'>;
    testEndpoint(): Promise<{
        message: string;
        timestamp: Date;
    }>;
}
