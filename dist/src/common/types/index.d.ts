export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
    timestamp: string;
}
export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
    meta: PaginationMeta;
}
export interface HealthCheckResponse {
    status: 'ok' | 'error';
    timestamp: string;
    uptime: number;
    environment: string;
    version: string;
}
export interface PaginationInfo {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}
export interface FilterOptions {
    categories?: string[];
    priceRange?: {
        min: number;
        max: number;
    };
    duration?: {
        min: number;
        max: number;
    };
    rating?: number;
    instructorId?: string;
}
export interface VideoMetadata {
    duration: number;
    size: number;
    format: string;
    resolution: string;
    bitrate: number;
}
export interface VideoAnalysisResponse {
    descriptions: string[];
    suggestedTags: string[];
    estimatedDuration: number;
    contentSummary: string;
}
export interface CourseCurriculum {
    modules: {
        id: string;
        title: string;
        description: string;
        lessons: {
            id: string;
            title: string;
            videoUrl: string;
            duration: number;
            orderIndex: number;
            isPreview: boolean;
        }[];
    }[];
}
export interface LearningProgress {
    courseId: string;
    lessonId: string;
    completedAt: Date;
    timeSpent: number;
    progressPercentage: number;
}
export interface BookmarkData {
    lessonId: string;
    timestamp: number;
    note?: string;
    title?: string;
}
export interface PaymentIntent {
    id: string;
    amount: number;
    currency: string;
    status: string;
    clientSecret: string;
}
export interface InstructorAnalytics {
    totalCourses: number;
    totalStudents: number;
    totalRevenue: number;
    averageRating: number;
    completionRate: number;
    monthlyRevenue: {
        month: string;
        revenue: number;
    }[];
}
export interface StudentAnalytics {
    totalEnrollments: number;
    completedCourses: number;
    totalTimeSpent: number;
    averageRating: number;
    learningStreak: number;
}
