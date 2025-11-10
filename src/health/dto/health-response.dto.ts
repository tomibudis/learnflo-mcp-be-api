import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO for health check response
 */
export class HealthResponseDto {
  @ApiProperty({ description: 'Health status', enum: ['ok', 'error'] })
  status: 'ok' | 'error';

  @ApiProperty({ description: 'Timestamp of the health check' })
  timestamp: string;

  @ApiProperty({ description: 'Application uptime in seconds' })
  uptime: number;

  @ApiProperty({ description: 'Application environment' })
  environment: string;

  @ApiProperty({ description: 'Application version' })
  version: string;
}

/**
 * DTO for readiness check response
 */
export class ReadinessResponseDto {
  @ApiProperty({ description: 'Application readiness status' })
  ready: boolean;

  @ApiProperty({ description: 'Timestamp of the readiness check' })
  timestamp: string;
}

/**
 * DTO for liveness check response
 */
export class LivenessResponseDto {
  @ApiProperty({ description: 'Application liveness status' })
  alive: boolean;

  @ApiProperty({ description: 'Timestamp of the liveness check' })
  timestamp: string;
}

/**
 * DTO for admin test response
 */
export class AdminTestResponseDto {
  @ApiProperty({ description: 'Admin test message' })
  message: string;

  @ApiProperty({ description: 'Timestamp of the admin test' })
  timestamp: string;

  @ApiProperty({ description: 'Application environment' })
  environment: string;
}
