import {
  IsString,
  IsNumber,
  IsOptional,
  IsArray,
  IsBoolean,
  Min,
  IsUrl,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateLessonDto {
  @ApiProperty({ description: 'Lesson title' })
  @IsString()
  title: string;

  @ApiProperty({ description: 'Video URL for the lesson' })
  @IsUrl()
  videoUrl: string;

  @ApiProperty({ description: 'Duration of the lesson in seconds' })
  @IsNumber()
  @Min(1)
  duration: number;

  @ApiProperty({ description: 'Order index of the lesson within the course' })
  @IsNumber()
  @Min(0)
  orderIndex: number;

  @ApiPropertyOptional({
    description: 'Whether this lesson is available as preview',
  })
  @IsOptional()
  @IsBoolean()
  isPreview?: boolean = false;
}

export class CreateModuleDto {
  @ApiProperty({ description: 'Module title' })
  @IsString()
  title: string;

  @ApiPropertyOptional({ description: 'Module description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: 'Lessons in this module' })
  @IsArray()
  lessons: CreateLessonDto[];
}

export class CreateCourseDto {
  @ApiProperty({ description: 'Course title' })
  @IsString()
  title: string;

  @ApiProperty({ description: 'Course description' })
  @IsString()
  description: string;

  @ApiProperty({ description: 'Course price in cents' })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiPropertyOptional({ description: 'Course thumbnail URL' })
  @IsOptional()
  @IsUrl()
  thumbnailUrl?: string;

  @ApiPropertyOptional({ description: 'Course trailer video URL' })
  @IsOptional()
  @IsUrl()
  trailerUrl?: string;

  @ApiPropertyOptional({ description: 'Course categories/tags' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  categories?: string[];

  @ApiPropertyOptional({ description: 'Course difficulty level' })
  @IsOptional()
  @IsString()
  difficulty?: 'beginner' | 'intermediate' | 'advanced';

  @ApiPropertyOptional({ description: 'Maximum number of students allowed' })
  @IsOptional()
  @IsNumber()
  @Min(1)
  maxStudents?: number;

  @ApiPropertyOptional({ description: 'Whether the course is published' })
  @IsOptional()
  @IsBoolean()
  isPublished?: boolean = false;

  @ApiProperty({ description: 'Course curriculum with modules and lessons' })
  @IsArray()
  modules: CreateModuleDto[];
}
