import { Injectable, BadRequestException } from '@nestjs/common';
import {
  VideoAnalysisRequestDto,
  VideoAnalysisResponseDto,
} from './dto/video-analysis.dto';
import { VideoMetadata } from '../common/types';

/**
 * Service for AI-powered features in the LearnFlo platform
 */
@Injectable()
export class AiService {
  /**
   * Analyzes video content and generates descriptions, tags, and suggestions
   */
  async analyzeVideo(
    videoAnalysisRequest: VideoAnalysisRequestDto,
  ): Promise<VideoAnalysisResponseDto> {
    try {
      // TODO: Integrate with OpenAI/Claude API for actual video analysis
      // For now, return mock data based on video URL patterns

      const { videoUrl, videoMetadata, language = 'en' } = videoAnalysisRequest;

      // Validate video URL
      if (!this.isValidVideoUrl(videoUrl)) {
        throw new BadRequestException('Invalid video URL provided');
      }

      // Mock AI analysis based on video URL
      const analysis = await this.generateMockAnalysis(
        videoUrl,
        videoMetadata,
        language,
      );

      return analysis;
    } catch (error) {
      throw new BadRequestException(`Video analysis failed: ${error.message}`);
    }
  }

  /**
   * Generates course description from video content
   */
  async generateCourseDescription(
    videoUrls: string[],
    language: string = 'en',
  ): Promise<string[]> {
    try {
      // TODO: Integrate with AI service to analyze multiple videos
      // For now, return mock descriptions

      const descriptions = [
        `Master the fundamentals of ${this.extractTopicFromUrls(videoUrls)} with this comprehensive course. Perfect for beginners looking to build a solid foundation.`,
        `Learn ${this.extractTopicFromUrls(videoUrls)} through hands-on projects and real-world examples. This course covers everything from basics to advanced techniques.`,
        `Transform your skills in ${this.extractTopicFromUrls(videoUrls)} with expert-led instruction. Includes practical exercises and downloadable resources.`,
      ];

      return descriptions;
    } catch (error) {
      throw new BadRequestException(
        `Description generation failed: ${error.message}`,
      );
    }
  }

  /**
   * Suggests tags based on video content
   */
  async suggestTags(
    videoUrl: string,
    existingTags?: string[],
  ): Promise<string[]> {
    try {
      // TODO: Integrate with AI service for tag suggestion
      // For now, return mock tags based on URL patterns

      const baseTags = this.extractTagsFromUrl(videoUrl);
      const suggestedTags = [...baseTags];

      // Add complementary tags
      if (baseTags.includes('programming')) {
        suggestedTags.push('coding', 'development', 'software', 'tutorial');
      } else if (baseTags.includes('design')) {
        suggestedTags.push('creative', 'visual', 'art', 'ui-ux');
      } else if (baseTags.includes('business')) {
        suggestedTags.push(
          'entrepreneurship',
          'strategy',
          'management',
          'marketing',
        );
      }

      // Remove duplicates and limit to 10 tags
      return [...new Set(suggestedTags)].slice(0, 10);
    } catch (error) {
      throw new BadRequestException(`Tag suggestion failed: ${error.message}`);
    }
  }

  /**
   * Suggests course title based on content
   */
  async suggestCourseTitle(
    videoUrls: string[],
    language: string = 'en',
  ): Promise<string> {
    try {
      // TODO: Integrate with AI service for title generation
      const topic = this.extractTopicFromUrls(videoUrls);
      const level = this.determineDifficultyLevel(videoUrls);

      return `${level} ${topic}: Complete Course`;
    } catch (error) {
      throw new BadRequestException(
        `Title suggestion failed: ${error.message}`,
      );
    }
  }

  /**
   * Suggests course categories based on content
   */
  async suggestCategories(videoUrls: string[]): Promise<string[]> {
    try {
      // TODO: Integrate with AI service for category suggestion
      const tags = videoUrls.flatMap((url) => this.extractTagsFromUrl(url));

      const categoryMap: { [key: string]: string[] } = {
        Technology: [
          'programming',
          'coding',
          'development',
          'software',
          'web',
          'mobile',
        ],
        Design: ['design', 'creative', 'visual', 'art', 'ui-ux', 'graphic'],
        Business: [
          'business',
          'entrepreneurship',
          'strategy',
          'management',
          'marketing',
        ],
        Education: ['teaching', 'learning', 'education', 'tutorial', 'course'],
        Lifestyle: [
          'health',
          'fitness',
          'cooking',
          'travel',
          'personal-development',
        ],
      };

      const suggestedCategories: string[] = [];

      for (const [category, keywords] of Object.entries(categoryMap)) {
        if (keywords.some((keyword) => tags.includes(keyword))) {
          suggestedCategories.push(category);
        }
      }

      return suggestedCategories.slice(0, 3);
    } catch (error) {
      throw new BadRequestException(
        `Category suggestion failed: ${error.message}`,
      );
    }
  }

  /**
   * Determines difficulty level based on content
   */
  async determineDifficultyLevel(
    videoUrls: string[],
  ): Promise<'beginner' | 'intermediate' | 'advanced'> {
    try {
      // TODO: Integrate with AI service for difficulty analysis
      const tags = videoUrls.flatMap((url) => this.extractTagsFromUrl(url));

      if (tags.some((tag) => ['advanced', 'expert', 'master'].includes(tag))) {
        return 'advanced';
      } else if (
        tags.some((tag) => ['intermediate', 'intermediate-level'].includes(tag))
      ) {
        return 'intermediate';
      } else {
        return 'beginner';
      }
    } catch (error) {
      throw new BadRequestException(
        `Difficulty analysis failed: ${error.message}`,
      );
    }
  }

  /**
   * Validates if the provided URL is a valid video URL
   */
  private isValidVideoUrl(url: string): boolean {
    const videoExtensions = ['.mp4', '.mov', '.avi', '.mkv', '.webm'];
    const videoDomains = ['youtube.com', 'vimeo.com', 'dailymotion.com'];

    return (
      videoExtensions.some((ext) => url.includes(ext)) ||
      videoDomains.some((domain) => url.includes(domain)) ||
      url.startsWith('https://')
    );
  }

  /**
   * Generates mock analysis for demonstration purposes
   */
  private async generateMockAnalysis(
    videoUrl: string,
    videoMetadata?: VideoMetadata,
    language: string = 'en',
  ): Promise<VideoAnalysisResponseDto> {
    const topic = this.extractTopicFromUrl(videoUrl);
    const tags = this.extractTagsFromUrl(videoUrl);

    const descriptions = [
      `Learn ${topic} fundamentals with this comprehensive tutorial. Perfect for beginners who want to master the basics.`,
      `Master ${topic} through hands-on examples and practical exercises. This course covers everything you need to know.`,
      `Transform your ${topic} skills with expert guidance and real-world applications. Includes downloadable resources and exercises.`,
    ];

    const contentSummary = `This video covers essential ${topic} concepts, providing a solid foundation for learners. The content is structured to help you understand core principles and apply them in practical scenarios.`;

    return {
      descriptions,
      suggestedTags: tags,
      estimatedDuration: videoMetadata?.duration || 1800, // 30 minutes default
      contentSummary,
      suggestedTitle: `Complete ${topic} Course`,
      suggestedCategories: await this.suggestCategories([videoUrl]),
      suggestedDifficulty: await this.determineDifficultyLevel([videoUrl]),
    };
  }

  /**
   * Extracts topic from video URL
   */
  private extractTopicFromUrl(url: string): string {
    const urlLower = url.toLowerCase();

    if (urlLower.includes('javascript') || urlLower.includes('js'))
      return 'JavaScript';
    if (urlLower.includes('python')) return 'Python';
    if (urlLower.includes('react')) return 'React';
    if (urlLower.includes('node')) return 'Node.js';
    if (urlLower.includes('design')) return 'Design';
    if (urlLower.includes('business')) return 'Business';
    if (urlLower.includes('marketing')) return 'Marketing';
    if (urlLower.includes('programming') || urlLower.includes('coding'))
      return 'Programming';

    return 'Technology';
  }

  /**
   * Extracts topic from multiple video URLs
   */
  private extractTopicFromUrls(urls: string[]): string {
    const topics = urls.map((url) => this.extractTopicFromUrl(url));
    const uniqueTopics = [...new Set(topics)];

    if (uniqueTopics.length === 1) {
      return uniqueTopics[0];
    } else if (uniqueTopics.length <= 3) {
      return uniqueTopics.join(' & ');
    } else {
      return 'Technology';
    }
  }

  /**
   * Extracts tags from video URL
   */
  private extractTagsFromUrl(url: string): string[] {
    const urlLower = url.toLowerCase();
    const tags: string[] = [];

    if (urlLower.includes('javascript') || urlLower.includes('js'))
      tags.push('javascript', 'programming');
    if (urlLower.includes('python')) tags.push('python', 'programming');
    if (urlLower.includes('react'))
      tags.push('react', 'javascript', 'frontend');
    if (urlLower.includes('node')) tags.push('nodejs', 'javascript', 'backend');
    if (urlLower.includes('design')) tags.push('design', 'creative');
    if (urlLower.includes('business'))
      tags.push('business', 'entrepreneurship');
    if (urlLower.includes('marketing')) tags.push('marketing', 'business');
    if (urlLower.includes('tutorial')) tags.push('tutorial', 'learning');
    if (urlLower.includes('course')) tags.push('course', 'education');

    return tags.length > 0 ? tags : ['technology', 'learning'];
  }
}
