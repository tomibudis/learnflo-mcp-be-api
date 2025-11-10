import { IsString, IsOptional, IsUrl } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { VideoMetadata } from '../../common/types';

export class VideoAnalysisRequestDto {
  @ApiProperty({ description: 'Video URL to analyze' })
  @IsUrl()
  videoUrl: string;

  @ApiPropertyOptional({ description: 'Video metadata' })
  @IsOptional()
  videoMetadata?: VideoMetadata;

  @ApiPropertyOptional({ description: 'Language for description generation' })
  @IsOptional()
  @IsString()
  language?: string = 'en';
}

export class VideoAnalysisResponseDto {
  @ApiProperty({ description: 'Generated descriptions' })
  descriptions: string[];

  @ApiProperty({ description: 'Suggested tags' })
  suggestedTags: string[];

  @ApiProperty({ description: 'Estimated duration in seconds' })
  estimatedDuration: number;

  @ApiProperty({ description: 'Content summary' })
  contentSummary: string;

  @ApiPropertyOptional({ description: 'Suggested title' })
  suggestedTitle?: string;

  @ApiPropertyOptional({ description: 'Suggested categories' })
  suggestedCategories?: string[];

  @ApiPropertyOptional({ description: 'Difficulty level suggestion' })
  suggestedDifficulty?: 'beginner' | 'intermediate' | 'advanced';
}
