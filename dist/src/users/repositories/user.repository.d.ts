import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreateUserInput, UpdateUserInput } from '../types/user.types';
import { IUserRepository } from './user.repository.interface';
import { PasswordService } from '@app/common/services/password.service';
export declare class UserRepository implements IUserRepository {
    private readonly userRepository;
    private readonly passwordService;
    constructor(userRepository: Repository<User>, passwordService: PasswordService);
    create(createUserInput: CreateUserInput): Promise<User>;
    findAll(page?: number, limit?: number): Promise<{
        users: User[];
        total: number;
    }>;
    findById(id: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    update(id: string, updateUserInput: UpdateUserInput): Promise<User>;
    delete(id: string): Promise<void>;
    existsByEmail(email: string): Promise<boolean>;
}
