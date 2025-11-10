import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './types/user.types';
import { ApiResponse as ApiResponseType } from '@app/common/types';
import {
  UserResponseDto,
  ApiResponseDto,
  PaginatedResponseDto,
} from './dto/user-response.dto';

/**
 * Controller for user management endpoints
 */
@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Create a new user
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new user' })
  @ApiCreatedResponse({
    description: 'User created successfully',
    type: UserResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data',
  })
  public async createUser(@Body() createUserDto: CreateUserDto): Promise<User> {
    return await this.usersService.createUser({
      email: createUserDto.email,
      password: createUserDto.password,
      firstName: createUserDto.firstName,
      lastName: createUserDto.lastName,
      phoneNumber: createUserDto.phoneNumber,
      avatarUrl: createUserDto.avatarUrl,
      role: createUserDto.role,
    });
  }

  /**
   * Get all users with pagination
   */
  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all users with pagination' })
  @ApiQuery({ name: 'page', required: false, description: 'Page number' })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page' })
  @ApiOkResponse({
    description: 'Users retrieved successfully',
    type: PaginatedResponseDto,
  })
  public async getAllUsers(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<ApiResponseType<User[]>> {
    return await this.usersService.getAllUsers({ page, limit });
  }

  /**
   * Get user by ID
   */
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', description: 'User ID' })
  @ApiOkResponse({
    description: 'User retrieved successfully',
    type: UserResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'User not found',
  })
  public async getUserById(@Param('id') id: string): Promise<User> {
    return await this.usersService.getUserById({ id });
  }

  /**
   * Update user by ID
   */
  @Put(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update user by ID' })
  @ApiParam({ name: 'id', description: 'User ID' })
  @ApiOkResponse({
    description: 'User updated successfully',
    type: UserResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'User not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data',
  })
  public async updateUser(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<User> {
    return await this.usersService.updateUser({
      id,
      email: updateUserDto.email,
      firstName: updateUserDto.firstName,
      lastName: updateUserDto.lastName,
      phoneNumber: updateUserDto.phoneNumber,
      avatarUrl: updateUserDto.avatarUrl,
      role: updateUserDto.role,
      isActive: updateUserDto.isActive,
      emailVerified: updateUserDto.emailVerified,
  });
  }

  /**
   * Delete user by ID
   */
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete user by ID' })
  @ApiParam({ name: 'id', description: 'User ID' })
  @ApiOkResponse({
    description: 'User deleted successfully',
    type: ApiResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'User not found',
  })
  public async deleteUser(@Param('id') id: string): Promise<ApiResponseType<null>> {
    return await this.usersService.deleteUser({ id });
  }

  /**
   * Admin test endpoint for smoke testing
   */
  @Get('admin/test')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin test endpoint for smoke testing' })
  @ApiOkResponse({
    description: 'Admin test successful',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string' },
        timestamp: { type: 'string' },
        userCount: { type: 'number' },
      },
    },
  })
  public adminTest(): {
    message: string;
    timestamp: string;
    userCount: number;
  } {
    return {
      message: 'Users module admin test endpoint is working correctly',
      timestamp: new Date().toISOString(),
      userCount: 0, // This would be the actual user count in a real implementation
    };
  }
}
