import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class LessonResponseDto {
  @ApiProperty({ description: 'Lesson ID' })
  id: string;

  @ApiProperty({ description: 'Lesson title' })
  title: string;

  @ApiProperty({ description: 'Video URL for the lesson' })
  videoUrl: string;

  @ApiProperty({ description: 'Duration of the lesson in seconds' })
  duration: number;

  @ApiProperty({ description: 'Order index of the lesson within the course' })
  orderIndex: number;

  @ApiProperty({ description: 'Whether this lesson is available as preview' })
  isPreview: boolean;

  @ApiProperty({ description: 'Lesson creation date' })
  createdAt: Date;

  @ApiProperty({ description: 'Lesson last update date' })
  updatedAt: Date;
}

export class ModuleResponseDto {
  @ApiProperty({ description: 'Module ID' })
  id: string;

  @ApiProperty({ description: 'Module title' })
  title: string;

  @ApiPropertyOptional({ description: 'Module description' })
  description?: string;

  @ApiProperty({ description: 'Lessons in this module' })
  lessons: LessonResponseDto[];

  @ApiProperty({ description: 'Module creation date' })
  createdAt: Date;

  @ApiProperty({ description: 'Module last update date' })
  updatedAt: Date;
}

export class CourseResponseDto {
  @ApiProperty({ description: 'Course ID' })
  id: string;

  @ApiProperty({ description: 'Course title' })
  title: string;

  @ApiProperty({ description: 'Course description' })
  description: string;

  @ApiProperty({ description: 'Course price in cents' })
  price: number;

  @ApiPropertyOptional({ description: 'Course thumbnail URL' })
  thumbnailUrl?: string;

  @ApiPropertyOptional({ description: 'Course trailer video URL' })
  trailerUrl?: string;

  @ApiPropertyOptional({ description: 'Course categories/tags' })
  categories?: string[];

  @ApiPropertyOptional({ description: 'Course difficulty level' })
  difficulty?: 'beginner' | 'intermediate' | 'advanced';

  @ApiPropertyOptional({ description: 'Maximum number of students allowed' })
  maxStudents?: number;

  @ApiProperty({ description: 'Whether the course is published' })
  isPublished: boolean;

  @ApiProperty({ description: 'Course curriculum with modules and lessons' })
  curriculum: ModuleResponseDto[];

  @ApiProperty({ description: 'Instructor ID' })
  instructorId: string;

  @ApiPropertyOptional({ description: 'Instructor name' })
  instructorName?: string;

  @ApiPropertyOptional({ description: 'Instructor avatar URL' })
  instructorAvatar?: string;

  @ApiProperty({ description: 'Total number of lessons' })
  totalLessons: number;

  @ApiProperty({ description: 'Total duration in seconds' })
  totalDuration: number;

  @ApiProperty({ description: 'Number of enrolled students' })
  enrolledStudents: number;

  @ApiPropertyOptional({ description: 'Average rating' })
  averageRating?: number;

  @ApiPropertyOptional({ description: 'Number of reviews' })
  reviewCount?: number;

  @ApiProperty({ description: 'Course creation date' })
  createdAt: Date;

  @ApiProperty({ description: 'Course last update date' })
  updatedAt: Date;
}
