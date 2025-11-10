export declare class LessonResponseDto {
    id: string;
    title: string;
    videoUrl: string;
    duration: number;
    orderIndex: number;
    isPreview: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare class ModuleResponseDto {
    id: string;
    title: string;
    description?: string;
    lessons: LessonResponseDto[];
    createdAt: Date;
    updatedAt: Date;
}
export declare class CourseResponseDto {
    id: string;
    title: string;
    description: string;
    price: number;
    thumbnailUrl?: string;
    trailerUrl?: string;
    categories?: string[];
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    maxStudents?: number;
    isPublished: boolean;
    curriculum: ModuleResponseDto[];
    instructorId: string;
    instructorName?: string;
    instructorAvatar?: string;
    totalLessons: number;
    totalDuration: number;
    enrolledStudents: number;
    averageRating?: number;
    reviewCount?: number;
    createdAt: Date;
    updatedAt: Date;
}
