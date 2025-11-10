"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const request = require("supertest");
const app_module_1 = require("../src/app.module");
describe('AppController (e2e)', () => {
    let app;
    beforeEach(async () => {
        const moduleFixture = await testing_1.Test.createTestingModule({
            imports: [app_module_1.AppModule],
        }).compile();
        app = moduleFixture.createNestApplication();
        await app.init();
    });
    afterAll(async () => {
        await app.close();
    });
    describe('/api/v1/health (GET)', () => {
        it('should return health status', () => {
            return request(app.getHttpServer())
                .get('/api/v1/health')
                .expect(200)
                .expect(res => {
                expect(res.body).toHaveProperty('status');
                expect(res.body).toHaveProperty('timestamp');
                expect(res.body).toHaveProperty('uptime');
                expect(res.body).toHaveProperty('environment');
                expect(res.body).toHaveProperty('version');
                expect(res.body.status).toBe('ok');
            });
        });
    });
    describe('/api/v1/health/ready (GET)', () => {
        it('should return readiness status', () => {
            return request(app.getHttpServer())
                .get('/api/v1/health/ready')
                .expect(200)
                .expect(res => {
                expect(res.body).toHaveProperty('ready');
                expect(res.body).toHaveProperty('timestamp');
                expect(typeof res.body.ready).toBe('boolean');
            });
        });
    });
    describe('/api/v1/health/alive (GET)', () => {
        it('should return liveness status', () => {
            return request(app.getHttpServer())
                .get('/api/v1/health/alive')
                .expect(200)
                .expect(res => {
                expect(res.body).toHaveProperty('alive');
                expect(res.body).toHaveProperty('timestamp');
                expect(typeof res.body.alive).toBe('boolean');
            });
        });
    });
    describe('/api/v1/health/admin/test (GET)', () => {
        it('should return admin test response', () => {
            return request(app.getHttpServer())
                .get('/api/v1/health/admin/test')
                .expect(200)
                .expect(res => {
                expect(res.body).toHaveProperty('message');
                expect(res.body).toHaveProperty('timestamp');
                expect(res.body).toHaveProperty('environment');
                expect(res.body.message).toContain('Admin test endpoint');
            });
        });
    });
});
//# sourceMappingURL=app.e2e-spec.js.map