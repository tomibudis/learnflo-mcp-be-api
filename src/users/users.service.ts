import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { User, CreateUserInput, UpdateUserInput } from './types/user.types';
import { ApiResponse } from '@app/common/types';
import { Tool, Resource } from '@rekog/mcp-nest';
import { z } from 'zod';
import { UserRepository } from './repositories/user.repository';

/**
 * Service for user management operations
 */
@Injectable()
export class UsersService {
  constructor(private readonly userRepository: UserRepository) {}

  /**
   * Create a new user
   */
  @Tool({
    name: 'createUser',
    description: 'Create a new user',
    parameters: z.object({
      email: z.string().email('Invalid email format'),
      password: z.string().min(6, 'Password must be at least 6 characters'),
      firstName: z.string().min(1, 'First name is required'),
      lastName: z.string().min(1, 'Last name is required'),
      phoneNumber: z.string().optional(),
      avatarUrl: z.string().url().optional(),
      role: z.enum(['student', 'instructor', 'admin']).optional(),
    }),
  })
  public async createUser(params: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    avatarUrl?: string;
    role?: 'student' | 'instructor' | 'admin';
  }): Promise<User> {
    const createUserInput: CreateUserInput = {
      email: params.email,
      password: params.password,
      firstName: params.firstName,
      lastName: params.lastName,
      phoneNumber: params.phoneNumber,
      avatarUrl: params.avatarUrl,
      role: params.role,
    };

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(createUserInput.email);
    if (existingUser) {
      throw new ConflictException(`User with email ${createUserInput.email} already exists`);
    }

    return await this.userRepository.create(createUserInput);
  }

  /**
   * Get all users with pagination
   */
  @Tool({
    name: 'getAllUsers',
    description: 'Get all users with pagination',
    parameters: z.object({
      page: z.number().optional(),
      limit: z.number().optional(),
    }),
  })
  public async getAllUsers(params: {
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<User[]>> {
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

  /**
   * Get user by ID
   */
  @Tool({
    name: 'getUserById',
    description: 'Get user by ID',
    parameters: z.object({
      id: z.string().min(1, 'User ID is required'),
    }),
  })
  public async getUserById(params: { id: string }): Promise<User> {
    const user = await this.userRepository.findById(params.id);
    if (!user) {
      throw new NotFoundException(`User with ID ${params.id} not found`);
    }
    return user;
  }

  /**
   * Update user by ID
   */
  @Tool({
    name: 'updateUser',
    description: 'Update user by ID',
    parameters: z.object({
      id: z.string().min(1, 'User ID is required'),
      email: z.string().email('Invalid email format').optional(),
      firstName: z.string().min(1, 'First name cannot be empty').optional(),
      lastName: z.string().min(1, 'Last name cannot be empty').optional(),
      phoneNumber: z.string().optional(),
      avatarUrl: z.string().url().optional(),
      role: z.enum(['student', 'instructor', 'admin']).optional(),
      isActive: z.boolean().optional(),
      emailVerified: z.boolean().optional(),
    }),
  })
  public async updateUser(params: {
    id: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    avatarUrl?: string;
    role?: 'student' | 'instructor' | 'admin';
    isActive?: boolean;
    emailVerified?: boolean;
  }): Promise<User> {
    const updateUserInput: UpdateUserInput = {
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

  /**
   * Delete user by ID
   */
  @Tool({
    name: 'deleteUser',
    description: 'Delete user by ID',
    parameters: z.object({
      id: z.string().min(1, 'User ID is required'),
    }),
  })
  public async deleteUser(params: { id: string }): Promise<ApiResponse<null>> {
    await this.userRepository.delete(params.id);

    return {
      success: true,
      data: null,
      message: 'User deleted successfully',
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Check if user exists by email
   */
  @Tool({
    name: 'isUserExistsByEmail',
    description: 'Check if user exists by email',
    parameters: z.object({
      email: z.string().email('Invalid email format'),
    }),
  })
  public async isUserExistsByEmail(params: { email: string }): Promise<boolean> {
    return await this.userRepository.existsByEmail(params.email);
  }
}
