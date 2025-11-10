import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';

/**
 * DTO for updating an existing user
 */
export class UpdateUserDto extends PartialType(CreateUserDto) {}
