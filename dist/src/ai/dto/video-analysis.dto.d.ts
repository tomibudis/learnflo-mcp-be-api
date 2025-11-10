import { VideoMetadata } from '../../common/types';
export declare class VideoAnalysisRequestDto {
    videoUrl: string;
    videoMetadata?: VideoMetadata;
    language?: string;
}
export declare class VideoAnalysisResponseDto {
    descriptions: string[];
    suggestedTags: string[];
    estimatedDuration: number;
    contentSummary: string;
    suggestedTitle?: string;
    suggestedCategories?: string[];
    suggestedDifficulty?: 'beginner' | 'intermediate' | 'advanced';
}
