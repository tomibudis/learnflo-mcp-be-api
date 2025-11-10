import { User } from '../entities/user.entity';
import { CreateUserInput, UpdateUserInput } from '../types/user.types';

/**
 * Interface for user repository operations
 */
export interface IUserRepository {
  create(createUserInput: CreateUserInput): Promise<User>;
  findAll(page?: number, limit?: number): Promise<{ users: User[]; total: number }>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  update(id: string, updateUserInput: UpdateUserInput): Promise<User>;
  delete(id: string): Promise<void>;
  existsByEmail(email: string): Promise<boolean>;
} 