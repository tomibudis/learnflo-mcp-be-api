import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * DTO for user response
 */
export class UserResponseDto {
  @ApiProperty({ description: 'User unique identifier' })
  id: string;

  @ApiProperty({ description: 'User email address' })
  email: string;

  @ApiProperty({ description: 'User first name' })
  firstName: string;

  @ApiProperty({ description: 'User last name' })
  lastName: string;

  @ApiPropertyOptional({ description: 'User phone number' })
  phoneNumber?: string;

  @ApiPropertyOptional({ description: 'User avatar URL' })
  avatarUrl?: string;

  @ApiProperty({ 
    description: 'User role',
    enum: ['student', 'instructor', 'admin']
  })
  role: 'student' | 'instructor' | 'admin';

  @ApiProperty({ description: 'User active status' })
  isActive: boolean;

  @ApiProperty({ description: 'Email verification status' })
  emailVerified: boolean;

  @ApiPropertyOptional({ description: 'Email verification timestamp' })
  emailVerifiedAt?: Date;

  @ApiPropertyOptional({ description: 'Last login timestamp' })
  lastLoginAt?: Date;

  @ApiProperty({ description: 'User creation timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'User last update timestamp' })
  updatedAt: Date;
}

/**
 * DTO for API response wrapper
 */
export class ApiResponseDto<T = any> {
  @ApiProperty({ description: 'Success status' })
  success: boolean;

  @ApiPropertyOptional({ description: 'Response data' })
  data?: T;

  @ApiPropertyOptional({ description: 'Response message' })
  message?: string;

  @ApiPropertyOptional({ description: 'Error message' })
  error?: string;

  @ApiProperty({ description: 'Response timestamp' })
  timestamp: string;
}

/**
 * DTO for paginated response
 */
export class PaginatedResponseDto<T = any> extends ApiResponseDto<T[]> {
  @ApiProperty({ description: 'Pagination metadata' })
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
