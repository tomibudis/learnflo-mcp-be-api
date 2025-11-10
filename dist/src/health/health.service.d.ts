import { HealthCheckResponse } from '@app/common/types';
export declare class HealthService {
    getHealthStatus(): HealthCheckResponse;
    isReady(): boolean;
    isAlive(): boolean;
}
