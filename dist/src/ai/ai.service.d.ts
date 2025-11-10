import { VideoAnalysisRequestDto, VideoAnalysisResponseDto } from './dto/video-analysis.dto';
export declare class AiService {
    analyzeVideo(videoAnalysisRequest: VideoAnalysisRequestDto): Promise<VideoAnalysisResponseDto>;
    generateCourseDescription(videoUrls: string[], language?: string): Promise<string[]>;
    suggestTags(videoUrl: string, existingTags?: string[]): Promise<string[]>;
    suggestCourseTitle(videoUrls: string[], language?: string): Promise<string>;
    suggestCategories(videoUrls: string[]): Promise<string[]>;
    determineDifficultyLevel(videoUrls: string[]): Promise<'beginner' | 'intermediate' | 'advanced'>;
    private isValidVideoUrl;
    private generateMockAnalysis;
    private extractTopicFromUrl;
    private extractTopicFromUrls;
    private extractTagsFromUrl;
}
