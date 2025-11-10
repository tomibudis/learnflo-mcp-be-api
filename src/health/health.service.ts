import { Injectable } from '@nestjs/common';
import { HealthCheckResponse } from '@app/common/types';

/**
 * Service for health check operations
 */
@Injectable()
export class HealthService {
  /**
   * Get application health status
   */
  public getHealthStatus(): HealthCheckResponse {
    const startTime = process.uptime();
    const environment = process.env.NODE_ENV || 'development';
    const version = process.env.APP_VERSION || '1.0.0';

    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: startTime,
      environment,
      version,
    };
  }

  /**
   * Check if the application is ready to serve requests
   */
  public isReady(): boolean {
    // Add any readiness checks here (database connection, external services, etc.)
    return true;
  }

  /**
   * Check if the application is alive
   */
  public isAlive(): boolean {
    // Add any liveness checks here
    return true;
  }
}
