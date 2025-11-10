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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const mcp_nest_1 = require("@rekog/mcp-nest");
const zod_1 = require("zod");
const user_repository_1 = require("./repositories/user.repository");
let UsersService = class UsersService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async createUser(params) {
        const createUserInput = {
            email: params.email,
            password: params.password,
            firstName: params.firstName,
            lastName: params.lastName,
            phoneNumber: params.phoneNumber,
            avatarUrl: params.avatarUrl,
            role: params.role,
        };
        const existingUser = await this.userRepository.findByEmail(createUserInput.email);
        if (existingUser) {
            throw new common_1.ConflictException(`User with email ${createUserInput.email} already exists`);
        }
        return await this.userRepository.create(createUserInput);
    }
    async getAllUsers(params) {
        const page = params.page ?? 1;
        const limit = params.limit ?? 10;
        const { users, total } = await this.userRepository.findAll(page, limit);
        return {
            success: true,
            data: users,
            message: 'Users retrieved successfully',
            timestamp: new Date().toISOString(),
        };
    }
    async getUserById(params) {
        const user = await this.userRepository.findById(params.id);
        if (!user) {
            throw new common_1.NotFoundException(`User with ID ${params.id} not found`);
        }
        return user;
    }
    async updateUser(params) {
        const updateUserInput = {
            email: params.email,
            firstName: params.firstName,
            lastName: params.lastName,
            phoneNumber: params.phoneNumber,
            avatarUrl: params.avatarUrl,
            role: params.role,
            isActive: params.isActive,
            emailVerified: params.emailVerified,
        };
        return await this.userRepository.update(params.id, updateUserInput);
    }
    async deleteUser(params) {
        await this.userRepository.delete(params.id);
        return {
            success: true,
            data: null,
            message: 'User deleted successfully',
            timestamp: new Date().toISOString(),
        };
    }
    async isUserExistsByEmail(params) {
        return await this.userRepository.existsByEmail(params.email);
    }
};
exports.UsersService = UsersService;
__decorate([
    (0, mcp_nest_1.Tool)({
        name: 'createUser',
        description: 'Create a new user',
        parameters: zod_1.z.object({
            email: zod_1.z.string().email('Invalid email format'),
            password: zod_1.z.string().min(6, 'Password must be at least 6 characters'),
            firstName: zod_1.z.string().min(1, 'First name is required'),
            lastName: zod_1.z.string().min(1, 'Last name is required'),
            phoneNumber: zod_1.z.string().optional(),
            avatarUrl: zod_1.z.string().url().optional(),
            role: zod_1.z.enum(['student', 'instructor', 'admin']).optional(),
        }),
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersService.prototype, "createUser", null);
__decorate([
    (0, mcp_nest_1.Tool)({
        name: 'getAllUsers',
        description: 'Get all users with pagination',
        parameters: zod_1.z.object({
            page: zod_1.z.number().optional(),
            limit: zod_1.z.number().optional(),
        }),
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersService.prototype, "getAllUsers", null);
__decorate([
    (0, mcp_nest_1.Tool)({
        name: 'getUserById',
        description: 'Get user by ID',
        parameters: zod_1.z.object({
            id: zod_1.z.string().min(1, 'User ID is required'),
        }),
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersService.prototype, "getUserById", null);
__decorate([
    (0, mcp_nest_1.Tool)({
        name: 'updateUser',
        description: 'Update user by ID',
        parameters: zod_1.z.object({
            id: zod_1.z.string().min(1, 'User ID is required'),
            email: zod_1.z.string().email('Invalid email format').optional(),
            firstName: zod_1.z.string().min(1, 'First name cannot be empty').optional(),
            lastName: zod_1.z.string().min(1, 'Last name cannot be empty').optional(),
            phoneNumber: zod_1.z.string().optional(),
            avatarUrl: zod_1.z.string().url().optional(),
            role: zod_1.z.enum(['student', 'instructor', 'admin']).optional(),
            isActive: zod_1.z.boolean().optional(),
            emailVerified: zod_1.z.boolean().optional(),
        }),
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersService.prototype, "updateUser", null);
__decorate([
    (0, mcp_nest_1.Tool)({
        name: 'deleteUser',
        description: 'Delete user by ID',
        parameters: zod_1.z.object({
            id: zod_1.z.string().min(1, 'User ID is required'),
        }),
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersService.prototype, "deleteUser", null);
__decorate([
    (0, mcp_nest_1.Tool)({
        name: 'isUserExistsByEmail',
        description: 'Check if user exists by email',
        parameters: zod_1.z.object({
            email: zod_1.z.string().email('Invalid email format'),
        }),
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersService.prototype, "isUserExistsByEmail", null);
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_repository_1.UserRepository])
], UsersService);
//# sourceMappingURL=users.service.js.map