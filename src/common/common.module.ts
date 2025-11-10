import { Module } from '@nestjs/common';
import { PasswordService } from './services/password.service';

/**
 * Common module for shared services and utilities
 */
@Module({
  providers: [PasswordService],
  exports: [PasswordService],
})
export class CommonModule {} 