import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './types/user.types';
import { ApiResponse as ApiResponseType } from '@app/common/types';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    createUser(createUserDto: CreateUserDto): Promise<User>;
    getAllUsers(page?: number, limit?: number): Promise<ApiResponseType<User[]>>;
    getUserById(id: string): Promise<User>;
    updateUser(id: string, updateUserDto: UpdateUserDto): Promise<User>;
    deleteUser(id: string): Promise<ApiResponseType<null>>;
    adminTest(): {
        message: string;
        timestamp: string;
        userCount: number;
    };
}
