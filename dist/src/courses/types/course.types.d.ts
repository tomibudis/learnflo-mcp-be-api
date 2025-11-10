export interface Course {
    id: string;
    instructorId: string;
    title: string;
    description: string;
    price: number;
    thumbnailUrl?: string;
    trailerUrl?: string;
    categories?: string[];
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    maxStudents?: number;
    isPublished: boolean;
    curriculum: CourseCurriculum;
    enrolledStudents: number;
    averageRating?: number;
    reviewCount?: number;
    createdAt: Date;
    updatedAt: Date;
}
export interface CourseCurriculum {
    modules: CourseModule[];
}
export interface CourseModule {
    id: string;
    title: string;
    description?: string;
    lessons: CourseLesson[];
    createdAt: Date;
    updatedAt: Date;
}
export interface CourseLesson {
    id: string;
    title: string;
    videoUrl: string;
    duration: number;
    orderIndex: number;
    isPreview: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface CourseFilters {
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
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    isPublished?: boolean;
}
export interface CourseSearchParams {
    query?: string;
    filters?: CourseFilters;
    sortBy?: 'title' | 'price' | 'rating' | 'createdAt' | 'enrolledStudents';
    sortOrder?: 'asc' | 'desc';
    page?: number;
    limit?: number;
}
