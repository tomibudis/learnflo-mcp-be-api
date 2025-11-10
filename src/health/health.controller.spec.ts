import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

describe('HealthController', () => {
  let controller: HealthController;
  let service: HealthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [HealthService],
    }).compile();

    controller = module.get<HealthController>(HealthController);
    service = module.get<HealthService>(HealthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getHealth', () => {
    it('should return health status', () => {
      const mockHealthStatus = {
        status: 'ok' as const,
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
