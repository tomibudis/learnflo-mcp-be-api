"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const health_service_1 = require("./health.service");
describe('HealthService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [health_service_1.HealthService],
        }).compile();
        service = module.get(health_service_1.HealthService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
    describe('getHealthStatus', () => {
        it('should return health status with correct structure', () => {
            const result = service.getHealthStatus();
            expect(result).toHaveProperty('status');
            expect(result).toHaveProperty('timestamp');
            expect(result).toHaveProperty('uptime');
            expect(result).toHaveProperty('environment');
            expect(result).toHaveProperty('version');
            expect(result.status).toBe('ok');
            expect(typeof result.uptime).toBe('number');
            expect(typeof result.timestamp).toBe('string');
        });
    });
    describe('isReady', () => {
        it('should return true for readiness check', () => {
            const result = service.isReady();
            expect(result).toBe(true);
        });
    });
    describe('isAlive', () => {
        it('should return true for liveness check', () => {
            const result = service.isAlive();
            expect(result).toBe(true);
        });
    });
});
//# sourceMappingURL=health.service.spec.js.map