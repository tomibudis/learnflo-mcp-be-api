import { User } from './types/user.types';
import { ApiResponse } from '@app/common/types';
import { UserRepository } from './repositories/user.repository';
export declare class UsersService {
    private readonly userRepository;
    constructor(userRepository: UserRepository);
    createUser(params: {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        phoneNumber?: string;
        avatarUrl?: string;
        role?: 'student' | 'instructor' | 'admin';
    }): Promise<User>;
    getAllUsers(params: {
        page?: number;
        limit?: number;
    }): Promise<ApiResponse<User[]>>;
    getUserById(params: {
        id: string;
    }): Promise<User>;
    updateUser(params: {
        id: string;
        email?: string;
        firstName?: string;
        lastName?: string;
        phoneNumber?: string;
        avatarUrl?: string;
        role?: 'student' | 'instructor' | 'admin';
        isActive?: boolean;
        emailVerified?: boolean;
    }): Promise<User>;
    deleteUser(params: {
        id: string;
    }): Promise<ApiResponse<null>>;
    isUserExistsByEmail(params: {
        email: string;
    }): Promise<boolean>;
}
