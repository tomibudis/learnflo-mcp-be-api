import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthModule } from './health/health.module';
import { UsersModule } from './users/users.module';
import { CoursesModule } from './courses/courses.module';
import { EnrollmentsModule } from './enrollments/enrollments.module';
import { AiModule } from './ai/ai.module';
import { McpModule } from '@rekog/mcp-nest';
import { getDatabaseConfig } from './common/config/database.config';
import { CommonModule } from './common/common.module';

/**
 * Main application module that imports all feature modules
 */
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => getDatabaseConfig(configService),
      inject: [ConfigService],
    }),
    McpModule.forRoot({
      name: 'LearnFlo-MCP',
      version: '1.0.0',
    }),
    CommonModule,
    HealthModule,
    UsersModule,
    CoursesModule,
    EnrollmentsModule,
    AiModule,
  ],
})
export class AppModule {}
