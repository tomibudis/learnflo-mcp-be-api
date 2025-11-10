import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Request,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EnrollmentsService } from './enrollments.service';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { EnrollmentResponseDto } from './dto/enrollment-response.dto';

/**
 * Controller for managing enrollments in the LearnFlo platform
 */
@ApiTags('enrollments')
@Controller('enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  /**
   * Creates a new enrollment
   */
  @Post()
  @ApiOperation({ summary: 'Enroll in a course' })
  @ApiResponse({
    status: 201,
    description: 'Enrollment created successfully',
    type: EnrollmentResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 409, description: 'Already enrolled' })
  async createEnrollment(
    @Request() req: any,
    @Body() createEnrollmentDto: CreateEnrollmentDto,
  ): Promise<EnrollmentResponseDto> {
    // TODO: Replace with actual user ID from JWT token
    const userId = req.user?.id || 'temp-user-id';
    return this.enrollmentsService.createEnrollment(
      userId,
      createEnrollmentDto,
    );
  }

  /**
   * Retrieves all enrollments for the current user
   */
  @Get('my-enrollments')
  @ApiOperation({ summary: 'Get current user enrollments' })
  @ApiResponse({
    status: 200,
    description: 'Enrollments retrieved successfully',
    type: [EnrollmentResponseDto],
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getMyEnrollments(
    @Request() req: any,
  ): Promise<EnrollmentResponseDto[]> {
    // TODO: Replace with actual user ID from JWT token
    const userId = req.user?.id || 'temp-user-id';
    return this.enrollmentsService.findEnrollmentsByUser(userId);
  }

  /**
   * Retrieves a specific enrollment by ID
   */
  @Get(':id')
  @ApiOperation({ summary: 'Get enrollment by ID' })
  @ApiResponse({
    status: 200,
    description: 'Enrollment retrieved successfully',
    type: EnrollmentResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Enrollment not found' })
  async findEnrollmentById(
    @Param('id') id: string,
  ): Promise<EnrollmentResponseDto> {
    return this.enrollmentsService.findEnrollmentById(id);
  }

  /**
   * Checks if user is enrolled in a course
   */
  @Get('check/:courseId')
  @ApiOperation({ summary: 'Check if user is enrolled in a course' })
  @ApiResponse({
    status: 200,
    description: 'Enrollment status checked',
    schema: {
      type: 'object',
      properties: {
        isEnrolled: { type: 'boolean' },
      },
    },
  })
  async checkEnrollment(
    @Request() req: any,
    @Param('courseId') courseId: string,
  ): Promise<{ isEnrolled: boolean }> {
    // TODO: Replace with actual user ID from JWT token
    const userId = req.user?.id || 'temp-user-id';
    const isEnrolled = await this.enrollmentsService.isUserEnrolled(
      userId,
      courseId,
    );
    return { isEnrolled };
  }

  /**
   * Updates enrollment progress
   */
  @Post(':id/progress')
  @ApiOperation({ summary: 'Update enrollment progress' })
  @ApiResponse({
    status: 200,
    description: 'Progress updated successfully',
    type: EnrollmentResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Enrollment not found' })
  async updateProgress(
    @Param('id') id: string,
    @Body() progressData: { completedLessons: number; totalTimeSpent: number },
  ): Promise<EnrollmentResponseDto> {
    return this.enrollmentsService.updateProgress(
      id,
      progressData.completedLessons,
      progressData.totalTimeSpent,
    );
  }

  /**
   * Cancels an enrollment
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Cancel enrollment' })
  @ApiResponse({
    status: 204,
    description: 'Enrollment cancelled successfully',
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Enrollment not found' })
  async cancelEnrollment(
    @Request() req: any,
    @Param('id') id: string,
  ): Promise<void> {
    // TODO: Replace with actual user ID from JWT token
    const userId = req.user?.id || 'temp-user-id';
    await this.enrollmentsService.cancelEnrollment(id, userId);
  }

  /**
   * Refunds an enrollment (admin only)
   */
  @Post(':id/refund')
  @ApiOperation({ summary: 'Refund enrollment' })
  @ApiResponse({
    status: 200,
    description: 'Enrollment refunded successfully',
    type: EnrollmentResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Enrollment not found' })
  async refundEnrollment(
    @Param('id') id: string,
  ): Promise<EnrollmentResponseDto> {
    return this.enrollmentsService.refundEnrollment(id);
  }

  /**
   * Gets enrollment statistics for a course (instructor only)
   */
  @Get('course/:courseId/stats')
  @ApiOperation({ summary: 'Get course enrollment statistics' })
  @ApiResponse({
    status: 200,
    description: 'Statistics retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        totalEnrollments: { type: 'number' },
        activeEnrollments: { type: 'number' },
        completedEnrollments: { type: 'number' },
        averageProgress: { type: 'number' },
        averageCompletionTime: { type: 'number' },
      },
    },
  })
  async getCourseEnrollmentStats(@Param('courseId') courseId: string): Promise<{
    totalEnrollments: number;
    activeEnrollments: number;
    completedEnrollments: number;
    averageProgress: number;
    averageCompletionTime: number;
  }> {
    return this.enrollmentsService.getCourseEnrollmentStats(courseId);
  }

  /**
   * Admin test endpoint for smoke testing
   */
  @Get('admin/test')
  @ApiOperation({ summary: 'Admin test endpoint' })
  @ApiResponse({ status: 200, description: 'Test successful' })
  async testEndpoint(): Promise<{ message: string; timestamp: Date }> {
    return {
      message: 'Enrollments service is running',
      timestamp: new Date(),
    };
  }
}
