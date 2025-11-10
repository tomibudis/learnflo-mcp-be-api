"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
let AiService = class AiService {
    async analyzeVideo(videoAnalysisRequest) {
        try {
            const { videoUrl, videoMetadata, language = 'en' } = videoAnalysisRequest;
            if (!this.isValidVideoUrl(videoUrl)) {
                throw new common_1.BadRequestException('Invalid video URL provided');
            }
            const analysis = await this.generateMockAnalysis(videoUrl, videoMetadata, language);
            return analysis;
        }
        catch (error) {
            throw new common_1.BadRequestException(`Video analysis failed: ${error.message}`);
        }
    }
    async generateCourseDescription(videoUrls, language = 'en') {
        try {
            const descriptions = [
                `Master the fundamentals of ${this.extractTopicFromUrls(videoUrls)} with this comprehensive course. Perfect for beginners looking to build a solid foundation.`,
                `Learn ${this.extractTopicFromUrls(videoUrls)} through hands-on projects and real-world examples. This course covers everything from basics to advanced techniques.`,
                `Transform your skills in ${this.extractTopicFromUrls(videoUrls)} with expert-led instruction. Includes practical exercises and downloadable resources.`,
            ];
            return descriptions;
        }
        catch (error) {
            throw new common_1.BadRequestException(`Description generation failed: ${error.message}`);
        }
    }
    async suggestTags(videoUrl, existingTags) {
        try {
            const baseTags = this.extractTagsFromUrl(videoUrl);
            const suggestedTags = [...baseTags];
            if (baseTags.includes('programming')) {
                suggestedTags.push('coding', 'development', 'software', 'tutorial');
            }
            else if (baseTags.includes('design')) {
                suggestedTags.push('creative', 'visual', 'art', 'ui-ux');
            }
            else if (baseTags.includes('business')) {
                suggestedTags.push('entrepreneurship', 'strategy', 'management', 'marketing');
            }
            return [...new Set(suggestedTags)].slice(0, 10);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Tag suggestion failed: ${error.message}`);
        }
    }
    async suggestCourseTitle(videoUrls, language = 'en') {
        try {
            const topic = this.extractTopicFromUrls(videoUrls);
            const level = this.determineDifficultyLevel(videoUrls);
            return `${level} ${topic}: Complete Course`;
        }
        catch (error) {
            throw new common_1.BadRequestException(`Title suggestion failed: ${error.message}`);
        }
    }
    async suggestCategories(videoUrls) {
        try {
            const tags = videoUrls.flatMap((url) => this.extractTagsFromUrl(url));
            const categoryMap = {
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
            const suggestedCategories = [];
            for (const [category, keywords] of Object.entries(categoryMap)) {
                if (keywords.some((keyword) => tags.includes(keyword))) {
                    suggestedCategories.push(category);
                }
            }
            return suggestedCategories.slice(0, 3);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Category suggestion failed: ${error.message}`);
        }
    }
    async determineDifficultyLevel(videoUrls) {
        try {
            const tags = videoUrls.flatMap((url) => this.extractTagsFromUrl(url));
            if (tags.some((tag) => ['advanced', 'expert', 'master'].includes(tag))) {
                return 'advanced';
            }
            else if (tags.some((tag) => ['intermediate', 'intermediate-level'].includes(tag))) {
                return 'intermediate';
            }
            else {
                return 'beginner';
            }
        }
        catch (error) {
            throw new common_1.BadRequestException(`Difficulty analysis failed: ${error.message}`);
        }
    }
    isValidVideoUrl(url) {
        const videoExtensions = ['.mp4', '.mov', '.avi', '.mkv', '.webm'];
        const videoDomains = ['youtube.com', 'vimeo.com', 'dailymotion.com'];
        return (videoExtensions.some((ext) => url.includes(ext)) ||
            videoDomains.some((domain) => url.includes(domain)) ||
            url.startsWith('https://'));
    }
    async generateMockAnalysis(videoUrl, videoMetadata, language = 'en') {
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
            estimatedDuration: videoMetadata?.duration || 1800,
            contentSummary,
            suggestedTitle: `Complete ${topic} Course`,
            suggestedCategories: await this.suggestCategories([videoUrl]),
            suggestedDifficulty: await this.determineDifficultyLevel([videoUrl]),
        };
    }
    extractTopicFromUrl(url) {
        const urlLower = url.toLowerCase();
        if (urlLower.includes('javascript') || urlLower.includes('js'))
            return 'JavaScript';
        if (urlLower.includes('python'))
            return 'Python';
        if (urlLower.includes('react'))
            return 'React';
        if (urlLower.includes('node'))
            return 'Node.js';
        if (urlLower.includes('design'))
            return 'Design';
        if (urlLower.includes('business'))
            return 'Business';
        if (urlLower.includes('marketing'))
            return 'Marketing';
        if (urlLower.includes('programming') || urlLower.includes('coding'))
            return 'Programming';
        return 'Technology';
    }
    extractTopicFromUrls(urls) {
        const topics = urls.map((url) => this.extractTopicFromUrl(url));
        const uniqueTopics = [...new Set(topics)];
        if (uniqueTopics.length === 1) {
            return uniqueTopics[0];
        }
        else if (uniqueTopics.length <= 3) {
            return uniqueTopics.join(' & ');
        }
        else {
            return 'Technology';
        }
    }
    extractTagsFromUrl(url) {
        const urlLower = url.toLowerCase();
        const tags = [];
        if (urlLower.includes('javascript') || urlLower.includes('js'))
            tags.push('javascript', 'programming');
        if (urlLower.includes('python'))
            tags.push('python', 'programming');
        if (urlLower.includes('react'))
            tags.push('react', 'javascript', 'frontend');
        if (urlLower.includes('node'))
            tags.push('nodejs', 'javascript', 'backend');
        if (urlLower.includes('design'))
            tags.push('design', 'creative');
        if (urlLower.includes('business'))
            tags.push('business', 'entrepreneurship');
        if (urlLower.includes('marketing'))
            tags.push('marketing', 'business');
        if (urlLower.includes('tutorial'))
            tags.push('tutorial', 'learning');
        if (urlLower.includes('course'))
            tags.push('course', 'education');
        return tags.length > 0 ? tags : ['technology', 'learning'];
    }
};
exports.AiService = AiService;
exports.AiService = AiService = __decorate([
    (0, common_1.Injectable)()
], AiService);
//# sourceMappingURL=ai.service.js.map