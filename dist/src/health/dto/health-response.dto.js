"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminTestResponseDto = exports.LivenessResponseDto = exports.ReadinessResponseDto = exports.HealthResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class HealthResponseDto {
}
exports.HealthResponseDto = HealthResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Health status', enum: ['ok', 'error'] }),
    __metadata("design:type", String)
], HealthResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Timestamp of the health check' }),
    __metadata("design:type", String)
], HealthResponseDto.prototype, "timestamp", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Application uptime in seconds' }),
    __metadata("design:type", Number)
], HealthResponseDto.prototype, "uptime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Application environment' }),
    __metadata("design:type", String)
], HealthResponseDto.prototype, "environment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Application version' }),
    __metadata("design:type", String)
], HealthResponseDto.prototype, "version", void 0);
class ReadinessResponseDto {
}
exports.ReadinessResponseDto = ReadinessResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Application readiness status' }),
    __metadata("design:type", Boolean)
], ReadinessResponseDto.prototype, "ready", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Timestamp of the readiness check' }),
    __metadata("design:type", String)
], ReadinessResponseDto.prototype, "timestamp", void 0);
class LivenessResponseDto {
}
exports.LivenessResponseDto = LivenessResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Application liveness status' }),
    __metadata("design:type", Boolean)
], LivenessResponseDto.prototype, "alive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Timestamp of the liveness check' }),
    __metadata("design:type", String)
], LivenessResponseDto.prototype, "timestamp", void 0);
class AdminTestResponseDto {
}
exports.AdminTestResponseDto = AdminTestResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Admin test message' }),
    __metadata("design:type", String)
], AdminTestResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Timestamp of the admin test' }),
    __metadata("design:type", String)
], AdminTestResponseDto.prototype, "timestamp", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Application environment' }),
    __metadata("design:type", String)
], AdminTestResponseDto.prototype, "environment", void 0);
//# sourceMappingURL=health-response.dto.js.map