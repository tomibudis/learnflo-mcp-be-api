import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CourseResponseDto } from './dto/course-response.dto';
import { PaginationDto } from '../common/dto/base.dto';
export declare class CoursesController {
    private readonly coursesService;
    constructor(coursesService: CoursesService);
    createCourse(req: any, createCourseDto: CreateCourseDto): Promise<CourseResponseDto>;
    findAllCourses(paginationDto: PaginationDto, query?: string, sortBy?: string, sortOrder?: 'asc' | 'desc'): Promise<{
        courses: CourseResponseDto[];
        pagination: any;
    }>;
    findCourseById(id: string): Promise<CourseResponseDto>;
    findCoursesByInstructor(instructorId: string): Promise<CourseResponseDto[]>;
    updateCourse(req: any, id: string, updateCourseDto: UpdateCourseDto): Promise<CourseResponseDto>;
    deleteCourse(req: any, id: string): Promise<void>;
    publishCourse(req: any, id: string): Promise<CourseResponseDto>;
    unpublishCourse(req: any, id: string): Promise<CourseResponseDto>;
    testEndpoint(): Promise<{
        message: string;
        timestamp: Date;
    }>;
}
