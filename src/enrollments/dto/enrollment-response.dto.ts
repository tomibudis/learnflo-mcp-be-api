import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class EnrollmentResponseDto {
  @ApiProperty({ description: 'Enrollment ID' })
  id: string;

  @ApiProperty({ description: 'User ID' })
  userId: string;

  @ApiProperty({ description: 'Course ID' })
  courseId: string;

  @ApiProperty({ description: 'Course title' })
  courseTitle: string;

  @ApiProperty({ description: 'Instructor ID' })
  instructorId: string;

  @ApiProperty({ description: 'Instructor name' })
  instructorName: string;

  @ApiProperty({ description: 'Enrollment status' })
  status: 'active' | 'completed' | 'cancelled' | 'refunded';

  @ApiProperty({ description: 'Enrollment date' })
  enrolledAt: Date;

  @ApiPropertyOptional({ description: 'Completion date' })
  completedAt?: Date;

  @ApiPropertyOptional({ description: 'Last accessed date' })
  lastAccessedAt?: Date;

  @ApiProperty({ description: 'Progress percentage (0-100)' })
  progressPercentage: number;

  @ApiProperty({ description: 'Total lessons in course' })
  totalLessons: number;

  @ApiProperty({ description: 'Completed lessons count' })
  completedLessons: number;

  @ApiProperty({ description: 'Total time spent in seconds' })
  totalTimeSpent: number;

  @ApiPropertyOptional({ description: 'Payment amount in cents' })
  paymentAmount?: number;

  @ApiPropertyOptional({ description: 'Payment currency' })
  paymentCurrency?: string;

  @ApiPropertyOptional({ description: 'Payment status' })
  paymentStatus?: 'pending' | 'completed' | 'failed' | 'refunded';
}
