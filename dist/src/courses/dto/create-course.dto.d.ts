export declare class CreateLessonDto {
    title: string;
    videoUrl: string;
    duration: number;
    orderIndex: number;
    isPreview?: boolean;
}
export declare class CreateModuleDto {
    title: string;
    description?: string;
    lessons: CreateLessonDto[];
}
export declare class CreateCourseDto {
    title: string;
    description: string;
    price: number;
    thumbnailUrl?: string;
    trailerUrl?: string;
    categories?: string[];
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    maxStudents?: number;
    isPublished?: boolean;
    modules: CreateModuleDto[];
}
