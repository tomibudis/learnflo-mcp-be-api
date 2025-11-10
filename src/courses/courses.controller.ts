import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Request,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CourseResponseDto } from './dto/course-response.dto';
import { PaginationDto } from '../common/dto/base.dto';
import { CourseSearchParams } from './types/course.types';

/**
 * Controller for managing courses in the LearnFlo platform
 */
@ApiTags('courses')
@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  /**
   * Creates a new course
   */
  @Post()
  @ApiOperation({ summary: 'Create a new course' })
  @ApiResponse({
    status: 201,
    description: 'Course created successfully',
    type: CourseResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async createCourse(
    @Request() req: any,
    @Body() createCourseDto: CreateCourseDto,
  ): Promise<CourseResponseDto> {
    // TODO: Replace with actual user ID from JWT token
    const instructorId = req.user?.id || 'temp-instructor-id';
    return this.coursesService.createCourse(instructorId, createCourseDto);
  }

  /**
   * Retrieves all published courses with filtering and pagination
   */
  @Get()
  @ApiOperation({ summary: 'Get all published courses' })
  @ApiResponse({
    status: 200,
    description: 'Courses retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        courses: {
          type: 'array',
          items: { $ref: '#/components/schemas/CourseResponseDto' },
        },
        pagination: {
          type: 'object',
          properties: {
            page: { type: 'number' },
            limit: { type: 'number' },
            total: { type: 'number' },
            totalPages: { type: 'number' },
          },
        },
      },
    },
  })
  @ApiQuery({ name: 'query', required: false, description: 'Search query' })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number',
    type: Number,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Items per page',
    type: Number,
  })
  @ApiQuery({ name: 'sortBy', required: false, description: 'Sort by field' })
  @ApiQuery({
    name: 'sortOrder',
    required: false,
    description: 'Sort order (asc/desc)',
  })
  async findAllCourses(
    @Query() paginationDto: PaginationDto,
    @Query('query') query?: string,
    @Query('sortBy') sortBy?: string,
    @Query('sortOrder') sortOrder?: 'asc' | 'desc',
  ): Promise<{ courses: CourseResponseDto[]; pagination: any }> {
    const params: CourseSearchParams = {
      query,
      page: paginationDto.page,
      limit: paginationDto.limit,
      sortBy: sortBy as any,
      sortOrder,
    };
    return this.coursesService.findAllCourses(params);
  }

  /**
   * Retrieves a specific course by ID
   */
  @Get(':id')
  @ApiOperation({ summary: 'Get a course by ID' })
  @ApiResponse({
    status: 200,
    description: 'Course retrieved successfully',
    type: CourseResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async findCourseById(@Param('id') id: string): Promise<CourseResponseDto> {
    return this.coursesService.findCourseById(id);
  }

  /**
   * Retrieves courses by instructor ID
   */
  @Get('instructor/:instructorId')
  @ApiOperation({ summary: 'Get courses by instructor ID' })
  @ApiResponse({
    status: 200,
    description: 'Instructor courses retrieved successfully',
    type: [CourseResponseDto],
  })
  async findCoursesByInstructor(
    @Param('instructorId') instructorId: string,
  ): Promise<CourseResponseDto[]> {
    return this.coursesService.findCoursesByInstructor(instructorId);
  }

  /**
   * Updates a course
   */
  @Patch(':id')
  @ApiOperation({ summary: 'Update a course' })
  @ApiResponse({
    status: 200,
    description: 'Course updated successfully',
    type: CourseResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - not the course owner' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async updateCourse(
    @Request() req: any,
    @Param('id') id: string,
    @Body() updateCourseDto: UpdateCourseDto,
  ): Promise<CourseResponseDto> {
    // TODO: Replace with actual user ID from JWT token
    const instructorId = req.user?.id || 'temp-instructor-id';
    return this.coursesService.updateCourse(id, instructorId, updateCourseDto);
  }

  /**
   * Deletes a course
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a course' })
  @ApiResponse({ status: 204, description: 'Course deleted successfully' })
  @ApiResponse({
    status: 400,
    description: 'Bad request - course has enrolled students',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - not the course owner' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async deleteCourse(
    @Request() req: any,
    @Param('id') id: string,
  ): Promise<void> {
    // TODO: Replace with actual user ID from JWT token
    const instructorId = req.user?.id || 'temp-instructor-id';
    return this.coursesService.deleteCourse(id, instructorId);
  }

  /**
   * Publishes a course
   */
  @Post(':id/publish')
  @ApiOperation({ summary: 'Publish a course' })
  @ApiResponse({
    status: 200,
    description: 'Course published successfully',
    type: CourseResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - course must have modules',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - not the course owner' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async publishCourse(
    @Request() req: any,
    @Param('id') id: string,
  ): Promise<CourseResponseDto> {
    // TODO: Replace with actual user ID from JWT token
    const instructorId = req.user?.id || 'temp-instructor-id';
    return this.coursesService.publishCourse(id, instructorId);
  }

  /**
   * Unpublishes a course
   */
  @Post(':id/unpublish')
  @ApiOperation({ summary: 'Unpublish a course' })
  @ApiResponse({
    status: 200,
    description: 'Course unpublished successfully',
    type: CourseResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - not the course owner' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async unpublishCourse(
    @Request() req: any,
    @Param('id') id: string,
  ): Promise<CourseResponseDto> {
    // TODO: Replace with actual user ID from JWT token
    const instructorId = req.user?.id || 'temp-instructor-id';
    return this.coursesService.unpublishCourse(id, instructorId);
  }

  /**
   * Admin test endpoint for smoke testing
   */
  @Get('admin/test')
  @ApiOperation({ summary: 'Admin test endpoint' })
  @ApiResponse({ status: 200, description: 'Test successful' })
  async testEndpoint(): Promise<{ message: string; timestamp: Date }> {
    return {
      message: 'Courses service is running',
      timestamp: new Date(),
    };
  }
}
