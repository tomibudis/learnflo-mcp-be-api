import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CourseResponseDto } from './dto/course-response.dto';
import {
  Course,
  CourseSearchParams,
  CourseFilters,
} from './types/course.types';
import { PaginationInfo } from '../common/types';

/**
 * Service for managing courses in the LearnFlo platform
 */
@Injectable()
export class CoursesService {
  private courses: Course[] = [];

  /**
   * Creates a new course
   */
  async createCourse(
    instructorId: string,
    createCourseDto: CreateCourseDto,
  ): Promise<CourseResponseDto> {
    const course: Course = {
      id: this.generateId(),
      instructorId,
      title: createCourseDto.title,
      description: createCourseDto.description,
      price: createCourseDto.price,
      thumbnailUrl: createCourseDto.thumbnailUrl,
      trailerUrl: createCourseDto.trailerUrl,
      categories: createCourseDto.categories,
      difficulty: createCourseDto.difficulty,
      maxStudents: createCourseDto.maxStudents,
      isPublished: createCourseDto.isPublished || false,
      curriculum: {
        modules: createCourseDto.modules.map((module) => ({
          id: this.generateId(),
          title: module.title,
          description: module.description,
          lessons: module.lessons.map((lesson) => ({
            id: this.generateId(),
            title: lesson.title,
            videoUrl: lesson.videoUrl,
            duration: lesson.duration,
            orderIndex: lesson.orderIndex,
            isPreview: lesson.isPreview || false,
            createdAt: new Date(),
            updatedAt: new Date(),
          })),
          createdAt: new Date(),
          updatedAt: new Date(),
        })),
      },
      enrolledStudents: 0,
      averageRating: undefined,
      reviewCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.courses.push(course);
    return this.mapToResponseDto(course);
  }

  /**
   * Retrieves all courses with optional filtering and pagination
   */
  async findAllCourses(
    params: CourseSearchParams,
  ): Promise<{ courses: CourseResponseDto[]; pagination: PaginationInfo }> {
    let filteredCourses = this.courses.filter((course) => course.isPublished);

    // Apply search query
    if (params.query) {
      const query = params.query.toLowerCase();
      filteredCourses = filteredCourses.filter(
        (course) =>
          course.title.toLowerCase().includes(query) ||
          course.description.toLowerCase().includes(query) ||
          course.categories?.some((cat) => cat.toLowerCase().includes(query)),
      );
    }

    // Apply filters
    if (params.filters) {
      filteredCourses = this.applyFilters(filteredCourses, params.filters);
    }

    // Apply sorting
    if (params.sortBy) {
      filteredCourses = this.sortCourses(
        filteredCourses,
        params.sortBy,
        params.sortOrder || 'desc',
      );
    }

    // Apply pagination
    const page = params.page || 1;
    const limit = params.limit || 20;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedCourses = filteredCourses.slice(startIndex, endIndex);

    const pagination: PaginationInfo = {
      page,
      limit,
      total: filteredCourses.length,
      totalPages: Math.ceil(filteredCourses.length / limit),
    };

    return {
      courses: paginatedCourses.map((course) => this.mapToResponseDto(course)),
      pagination,
    };
  }

  /**
   * Retrieves a course by ID
   */
  async findCourseById(courseId: string): Promise<CourseResponseDto> {
    const course = this.courses.find((c) => c.id === courseId);
    if (!course) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }
    return this.mapToResponseDto(course);
  }

  /**
   * Retrieves courses by instructor ID
   */
  async findCoursesByInstructor(
    instructorId: string,
  ): Promise<CourseResponseDto[]> {
    const instructorCourses = this.courses.filter(
      (course) => course.instructorId === instructorId,
    );
    return instructorCourses.map((course) => this.mapToResponseDto(course));
  }

  /**
   * Updates a course
   */
  async updateCourse(
    courseId: string,
    instructorId: string,
    updateCourseDto: UpdateCourseDto,
  ): Promise<CourseResponseDto> {
    const courseIndex = this.courses.findIndex((c) => c.id === courseId);
    if (courseIndex === -1) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }

    const course = this.courses[courseIndex];
    if (course.instructorId !== instructorId) {
      throw new ForbiddenException('You can only update your own courses');
    }

    // Update course properties
    Object.assign(course, updateCourseDto);
    course.updatedAt = new Date();

    // Update curriculum if provided
    if (updateCourseDto.modules) {
      course.curriculum = {
        modules: updateCourseDto.modules.map((module) => ({
          id: this.generateId(),
          title: module.title,
          description: module.description,
          lessons: module.lessons.map((lesson) => ({
            id: this.generateId(),
            title: lesson.title,
            videoUrl: lesson.videoUrl,
            duration: lesson.duration,
            orderIndex: lesson.orderIndex,
            isPreview: lesson.isPreview || false,
            createdAt: new Date(),
            updatedAt: new Date(),
          })),
          createdAt: new Date(),
          updatedAt: new Date(),
        })),
      };
    }

    this.courses[courseIndex] = course;
    return this.mapToResponseDto(course);
  }

  /**
   * Deletes a course
   */
  async deleteCourse(courseId: string, instructorId: string): Promise<void> {
    const courseIndex = this.courses.findIndex((c) => c.id === courseId);
    if (courseIndex === -1) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }

    const course = this.courses[courseIndex];
    if (course.instructorId !== instructorId) {
      throw new ForbiddenException('You can only delete your own courses');
    }

    if (course.enrolledStudents > 0) {
      throw new BadRequestException(
        'Cannot delete course with enrolled students',
      );
    }

    this.courses.splice(courseIndex, 1);
  }

  /**
   * Publishes a course
   */
  async publishCourse(
    courseId: string,
    instructorId: string,
  ): Promise<CourseResponseDto> {
    const course = this.courses.find((c) => c.id === courseId);
    if (!course) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }

    if (course.instructorId !== instructorId) {
      throw new ForbiddenException('You can only publish your own courses');
    }

    if (!course.curriculum.modules.length) {
      throw new BadRequestException(
        'Course must have at least one module to be published',
      );
    }

    course.isPublished = true;
    course.updatedAt = new Date();

    return this.mapToResponseDto(course);
  }

  /**
   * Unpublishes a course
   */
  async unpublishCourse(
    courseId: string,
    instructorId: string,
  ): Promise<CourseResponseDto> {
    const course = this.courses.find((c) => c.id === courseId);
    if (!course) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }

    if (course.instructorId !== instructorId) {
      throw new ForbiddenException('You can only unpublish your own courses');
    }

    course.isPublished = false;
    course.updatedAt = new Date();

    return this.mapToResponseDto(course);
  }

  /**
   * Increments enrolled students count
   */
  async incrementEnrolledStudents(courseId: string): Promise<void> {
    const course = this.courses.find((c) => c.id === courseId);
    if (course) {
      course.enrolledStudents++;
      course.updatedAt = new Date();
    }
  }

  /**
   * Updates course rating
   */
  async updateCourseRating(courseId: string, rating: number): Promise<void> {
    const course = this.courses.find((c) => c.id === courseId);
    if (course) {
      const currentTotal = (course.averageRating || 0) * course.reviewCount;
      course.reviewCount++;
      course.averageRating = (currentTotal + rating) / course.reviewCount;
      course.updatedAt = new Date();
    }
  }

  /**
   * Applies filters to courses
   */
  private applyFilters(courses: Course[], filters: CourseFilters): Course[] {
    return courses.filter((course) => {
      if (filters.categories && filters.categories.length > 0) {
        const hasMatchingCategory = course.categories?.some((cat) =>
          filters.categories!.includes(cat),
        );
        if (!hasMatchingCategory) return false;
      }

      if (filters.priceRange) {
        if (
          course.price < filters.priceRange.min ||
          course.price > filters.priceRange.max
        ) {
          return false;
        }
      }

      if (filters.rating && course.averageRating) {
        if (course.averageRating < filters.rating) {
          return false;
        }
      }

      if (filters.instructorId) {
        if (course.instructorId !== filters.instructorId) {
          return false;
        }
      }

      if (filters.difficulty) {
        if (course.difficulty !== filters.difficulty) {
          return false;
        }
      }

      if (filters.isPublished !== undefined) {
        if (course.isPublished !== filters.isPublished) {
          return false;
        }
      }

      return true;
    });
  }

  /**
   * Sorts courses by specified criteria
   */
  private sortCourses(
    courses: Course[],
    sortBy: string,
    sortOrder: 'asc' | 'desc',
  ): Course[] {
    return courses.sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortBy) {
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'price':
          aValue = a.price;
          bValue = b.price;
          break;
        case 'rating':
          aValue = a.averageRating || 0;
          bValue = b.averageRating || 0;
          break;
        case 'createdAt':
          aValue = a.createdAt.getTime();
          bValue = b.createdAt.getTime();
          break;
        case 'enrolledStudents':
          aValue = a.enrolledStudents;
          bValue = b.enrolledStudents;
          break;
        default:
          aValue = a.createdAt.getTime();
          bValue = b.createdAt.getTime();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }

  /**
   * Maps course to response DTO
   */
  private mapToResponseDto(course: Course): CourseResponseDto {
    const totalLessons = course.curriculum.modules.reduce(
      (total, module) => total + module.lessons.length,
      0,
    );
    const totalDuration = course.curriculum.modules.reduce(
      (total, module) =>
        total +
        module.lessons.reduce(
          (moduleTotal, lesson) => moduleTotal + lesson.duration,
          0,
        ),
      0,
    );

    return {
      id: course.id,
      title: course.title,
      description: course.description,
      price: course.price,
      thumbnailUrl: course.thumbnailUrl,
      trailerUrl: course.trailerUrl,
      categories: course.categories,
      difficulty: course.difficulty,
      maxStudents: course.maxStudents,
      isPublished: course.isPublished,
      curriculum: course.curriculum.modules.map((module) => ({
        id: module.id,
        title: module.title,
        description: module.description,
        lessons: module.lessons.map((lesson) => ({
          id: lesson.id,
          title: lesson.title,
          videoUrl: lesson.videoUrl,
          duration: lesson.duration,
          orderIndex: lesson.orderIndex,
          isPreview: lesson.isPreview,
          createdAt: lesson.createdAt,
          updatedAt: lesson.updatedAt,
        })),
        createdAt: module.createdAt,
        updatedAt: module.updatedAt,
      })),
      instructorId: course.instructorId,
      instructorName: undefined, // Would be populated from user service
      instructorAvatar: undefined, // Would be populated from user service
      totalLessons,
      totalDuration,
      enrolledStudents: course.enrolledStudents,
      averageRating: course.averageRating,
      reviewCount: course.reviewCount,
      createdAt: course.createdAt,
      updatedAt: course.updatedAt,
    };
  }

  /**
   * Generates a unique ID
   */
  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
