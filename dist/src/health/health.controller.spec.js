"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const health_controller_1 = require("./health.controller");
const health_service_1 = require("./health.service");
describe('HealthController', () => {
    let controller;
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [health_controller_1.HealthController],
            providers: [health_service_1.HealthService],
        }).compile();
        controller = module.get(health_controller_1.HealthController);
        service = module.get(health_service_1.HealthService);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
    describe('getHealth', () => {
        it('should return health status', () => {
            const mockHealthStatus = {
                status: 'ok',
                timestamp: '2023-01-01T00:00:00.000Z',
                uptime: 100,
                environment: 'test',
                version: '1.0.0',
            };
            jest.spyOn(service, 'getHealthStatus').mockReturnValue(mockHealthStatus);
            const result = controller.getHealth();
            expect(result).toEqual(mockHealthStatus);
            expect(service.getHealthStatus).toHaveBeenCalled();
        });
    });
    describe('checkReady', () => {
        it('should return readiness status', () => {
            jest.spyOn(service, 'isReady').mockReturnValue(true);
            const result = controller.checkReady();
            expect(result).toHaveProperty('ready', true);
            expect(result).toHaveProperty('timestamp');
            expect(service.isReady).toHaveBeenCalled();
        });
    });
    describe('checkAlive', () => {
        it('should return liveness status', () => {
            jest.spyOn(service, 'isAlive').mockReturnValue(true);
            const result = controller.checkAlive();
            expect(result).toHaveProperty('alive', true);
            expect(result).toHaveProperty('timestamp');
            expect(service.isAlive).toHaveBeenCalled();
        });
    });
    describe('adminTest', () => {
        it('should return admin test response', () => {
            const result = controller.adminTest();
            expect(result).toHaveProperty('message');
            expect(result).toHaveProperty('timestamp');
            expect(result).toHaveProperty('environment');
            expect(result.message).toContain('Admin test endpoint');
        });
    });
});
//# sourceMappingURL=health.controller.spec.js.map