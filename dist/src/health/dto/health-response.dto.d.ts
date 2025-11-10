export declare class HealthResponseDto {
    status: 'ok' | 'error';
    timestamp: string;
    uptime: number;
    environment: string;
    version: string;
}
export declare class ReadinessResponseDto {
    ready: boolean;
    timestamp: string;
}
export declare class LivenessResponseDto {
    alive: boolean;
    timestamp: string;
}
export declare class AdminTestResponseDto {
    message: string;
    timestamp: string;
    environment: string;
}
