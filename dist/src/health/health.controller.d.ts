import { HealthService } from './health.service';
import { HealthCheckResponse } from '@app/common/types';
export declare class HealthController {
    private readonly healthService;
    constructor(healthService: HealthService);
    getHealth(): HealthCheckResponse;
    checkReady(): {
        ready: boolean;
        timestamp: string;
    };
    checkAlive(): {
        alive: boolean;
        timestamp: string;
    };
    adminTest(): {
        message: string;
        timestamp: string;
        environment: string;
    };
}
