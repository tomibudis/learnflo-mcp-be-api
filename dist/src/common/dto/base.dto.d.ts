export declare class PaginationDto {
    page?: number;
    limit?: number;
}
export declare class BaseResponseDto {
    success: boolean;
    message?: string;
    data?: any;
}
export declare class PaginatedResponseDto<T> extends BaseResponseDto {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
export declare class ErrorResponseDto extends BaseResponseDto {
    success: false;
    error: {
        code: string;
        message: string;
        details?: any;
    };
}
