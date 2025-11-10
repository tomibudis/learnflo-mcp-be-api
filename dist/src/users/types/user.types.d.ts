export interface User {
    id: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    avatarUrl?: string;
    role: 'student' | 'instructor' | 'admin';
    isActive: boolean;
    emailVerified: boolean;
    emailVerifiedAt?: Date;
    lastLoginAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateUserInput {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    avatarUrl?: string;
    role?: 'student' | 'instructor' | 'admin';
}
export interface UpdateUserInput {
    email?: string;
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    avatarUrl?: string;
    role?: 'student' | 'instructor' | 'admin';
    isActive?: boolean;
    emailVerified?: boolean;
    emailVerifiedAt?: Date;
    lastLoginAt?: Date;
}
