import { Controller, Get, HttpStatus, HttpCode } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { HealthService } from './health.service';
import { HealthCheckResponse } from '@app/common/types';
import {
  HealthResponseDto,
  ReadinessResponseDto,
  LivenessResponseDto,
  AdminTestResponseDto,
} from './dto/health-response.dto';

/**
 * Controller for health check endpoints
 */
@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  /**
   * Get application health status
   */
  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get application health status' })
  @ApiOkResponse({
    description: 'Application health status retrieved successfully',
    type: HealthResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Health check successful',
  })
  public getHealth(): HealthCheckResponse {
    return this.healthService.getHealthStatus();
  }

  /**
   * Check if the application is ready
   */
  @Get('ready')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Check if application is ready' })
  @ApiOkResponse({
    description: 'Application readiness check',
    type: ReadinessResponseDto,
  })
  public checkReady(): { ready: boolean; timestamp: string } {
    return {
      ready: this.healthService.isReady(),
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Check if the application is alive
   */
  @Get('alive')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Check if application is alive' })
  @ApiOkResponse({
    description: 'Application liveness check',
    type: LivenessResponseDto,
  })
  public checkAlive(): { alive: boolean; timestamp: string } {
    return {
      alive: this.healthService.isAlive(),
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Admin test endpoint for smoke testing
   */
  @Get('admin/test')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin test endpoint for smoke testing' })
  @ApiOkResponse({
    description: 'Admin test successful',
    type: AdminTestResponseDto,
  })
  public adminTest(): {
    message: string;
    timestamp: string;
    environment: string;
  } {
    return {
      message: 'Admin test endpoint is working correctly',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
    };
  }
}
