import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CourseResponseDto } from './dto/course-response.dto';
import { CourseSearchParams } from './types/course.types';
import { PaginationInfo } from '../common/types';
export declare class CoursesService {
    private courses;
    createCourse(instructorId: string, createCourseDto: CreateCourseDto): Promise<CourseResponseDto>;
    findAllCourses(params: CourseSearchParams): Promise<{
        courses: CourseResponseDto[];
        pagination: PaginationInfo;
    }>;
    findCourseById(courseId: string): Promise<CourseResponseDto>;
    findCoursesByInstructor(instructorId: string): Promise<CourseResponseDto[]>;
    updateCourse(courseId: string, instructorId: string, updateCourseDto: UpdateCourseDto): Promise<CourseResponseDto>;
    deleteCourse(courseId: string, instructorId: string): Promise<void>;
    publishCourse(courseId: string, instructorId: string): Promise<CourseResponseDto>;
    unpublishCourse(courseId: string, instructorId: string): Promise<CourseResponseDto>;
    incrementEnrolledStudents(courseId: string): Promise<void>;
    updateCourseRating(courseId: string, rating: number): Promise<void>;
    private applyFilters;
    private sortCourses;
    private mapToResponseDto;
    private generateId;
}
