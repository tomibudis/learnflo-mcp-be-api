import { IsOptional, IsNumber, Min, Max } from 'class-validator';
import { Transform } from 'class-transformer';

export class PaginationDto {
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 20;
}

export class BaseResponseDto {
  success: boolean;
  message?: string;
  data?: any;
}

export class PaginatedResponseDto<T> extends BaseResponseDto {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export class ErrorResponseDto extends BaseResponseDto {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
}
