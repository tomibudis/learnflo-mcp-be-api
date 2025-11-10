import { Controller, Post, Body, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AiService } from './ai.service';
import {
  VideoAnalysisRequestDto,
  VideoAnalysisResponseDto,
} from './dto/video-analysis.dto';

/**
 * Controller for AI-powered features in the LearnFlo platform
 */
@ApiTags('ai')
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  /**
   * Analyzes video content and generates descriptions, tags, and suggestions
   */
  @Post('analyze-video')
  @ApiOperation({ summary: 'Analyze video content using AI' })
  @ApiResponse({
    status: 200,
    description: 'Video analysis completed successfully',
    type: VideoAnalysisResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request - invalid video URL' })
  async analyzeVideo(
    @Body() videoAnalysisRequest: VideoAnalysisRequestDto,
  ): Promise<VideoAnalysisResponseDto> {
    return this.aiService.analyzeVideo(videoAnalysisRequest);
  }

  /**
   * Generates course description from video content
   */
  @Post('generate-description')
  @ApiOperation({ summary: 'Generate course description from videos' })
  @ApiResponse({
    status: 200,
    description: 'Description generated successfully',
    schema: {
      type: 'array',
      items: { type: 'string' },
    },
  })
  async generateCourseDescription(
    @Body() request: { videoUrls: string[]; language?: string },
  ): Promise<string[]> {
    return this.aiService.generateCourseDescription(
      request.videoUrls,
      request.language,
    );
  }

  /**
   * Suggests tags based on video content
   */
  @Post('suggest-tags')
  @ApiOperation({ summary: 'Suggest tags for video content' })
  @ApiResponse({
    status: 200,
    description: 'Tags suggested successfully',
    schema: {
      type: 'array',
      items: { type: 'string' },
    },
  })
  async suggestTags(
    @Body() request: { videoUrl: string; existingTags?: string[] },
  ): Promise<string[]> {
    return this.aiService.suggestTags(request.videoUrl, request.existingTags);
  }

  /**
   * Suggests course title based on content
   */
  @Post('suggest-title')
  @ApiOperation({ summary: 'Suggest course title from videos' })
  @ApiResponse({
    status: 200,
    description: 'Title suggested successfully',
    schema: {
      type: 'string',
    },
  })
  async suggestCourseTitle(
    @Body() request: { videoUrls: string[]; language?: string },
  ): Promise<string> {
    return this.aiService.suggestCourseTitle(
      request.videoUrls,
      request.language,
    );
  }

  /**
   * Suggests course categories based on content
   */
  @Post('suggest-categories')
  @ApiOperation({ summary: 'Suggest course categories from videos' })
  @ApiResponse({
    status: 200,
    description: 'Categories suggested successfully',
    schema: {
      type: 'array',
      items: { type: 'string' },
    },
  })
  async suggestCategories(
    @Body() request: { videoUrls: string[] },
  ): Promise<string[]> {
    return this.aiService.suggestCategories(request.videoUrls);
  }

  /**
   * Determines difficulty level based on content
   */
  @Post('determine-difficulty')
  @ApiOperation({ summary: 'Determine course difficulty level from videos' })
  @ApiResponse({
    status: 200,
    description: 'Difficulty level determined successfully',
    schema: {
      type: 'string',
      enum: ['beginner', 'intermediate', 'advanced'],
    },
  })
  async determineDifficultyLevel(
    @Body() request: { videoUrls: string[] },
  ): Promise<'beginner' | 'intermediate' | 'advanced'> {
    return this.aiService.determineDifficultyLevel(request.videoUrls);
  }

  /**
   * Admin test endpoint for smoke testing
   */
  @Get('admin/test')
  @ApiOperation({ summary: 'Admin test endpoint' })
  @ApiResponse({ status: 200, description: 'Test successful' })
  async testEndpoint(): Promise<{ message: string; timestamp: Date }> {
    return {
      message: 'AI service is running',
      timestamp: new Date(),
    };
  }
}
