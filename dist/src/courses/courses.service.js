"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoursesService = void 0;
const common_1 = require("@nestjs/common");
let CoursesService = class CoursesService {
    constructor() {
        this.courses = [];
    }
    async createCourse(instructorId, createCourseDto) {
        const course = {
            id: this.generateId(),
            instructorId,
            title: createCourseDto.title,
            description: createCourseDto.description,
            price: createCourseDto.price,
            thumbnailUrl: createCourseDto.thumbnailUrl,
            trailerUrl: createCourseDto.trailerUrl,
            categories: createCourseDto.categories,
            difficulty: createCourseDto.difficulty,
            maxStudents: createCourseDto.maxStudents,
            isPublished: createCourseDto.isPublished || false,
            curriculum: {
                modules: createCourseDto.modules.map((module) => ({
                    id: this.generateId(),
                    title: module.title,
                    description: module.description,
                    lessons: module.lessons.map((lesson) => ({
                        id: this.generateId(),
                        title: lesson.title,
                        videoUrl: lesson.videoUrl,
                        duration: lesson.duration,
                        orderIndex: lesson.orderIndex,
                        isPreview: lesson.isPreview || false,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    })),
                    createdAt: new Date(),
                    updatedAt: new Date(),
                })),
            },
            enrolledStudents: 0,
            averageRating: undefined,
            reviewCount: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        this.courses.push(course);
        return this.mapToResponseDto(course);
    }
    async findAllCourses(params) {
        let filteredCourses = this.courses.filter((course) => course.isPublished);
        if (params.query) {
            const query = params.query.toLowerCase();
            filteredCourses = filteredCourses.filter((course) => course.title.toLowerCase().includes(query) ||
                course.description.toLowerCase().includes(query) ||
                course.categories?.some((cat) => cat.toLowerCase().includes(query)));
        }
        if (params.filters) {
            filteredCourses = this.applyFilters(filteredCourses, params.filters);
        }
        if (params.sortBy) {
            filteredCourses = this.sortCourses(filteredCourses, params.sortBy, params.sortOrder || 'desc');
        }
        const page = params.page || 1;
        const limit = params.limit || 20;
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedCourses = filteredCourses.slice(startIndex, endIndex);
        const pagination = {
            page,
            limit,
            total: filteredCourses.length,
            totalPages: Math.ceil(filteredCourses.length / limit),
        };
        return {
            courses: paginatedCourses.map((course) => this.mapToResponseDto(course)),
            pagination,
        };
    }
    async findCourseById(courseId) {
        const course = this.courses.find((c) => c.id === courseId);
        if (!course) {
            throw new common_1.NotFoundException(`Course with ID ${courseId} not found`);
        }
        return this.mapToResponseDto(course);
    }
    async findCoursesByInstructor(instructorId) {
        const instructorCourses = this.courses.filter((course) => course.instructorId === instructorId);
        return instructorCourses.map((course) => this.mapToResponseDto(course));
    }
    async updateCourse(courseId, instructorId, updateCourseDto) {
        const courseIndex = this.courses.findIndex((c) => c.id === courseId);
        if (courseIndex === -1) {
            throw new common_1.NotFoundException(`Course with ID ${courseId} not found`);
        }
        const course = this.courses[courseIndex];
        if (course.instructorId !== instructorId) {
            throw new common_1.ForbiddenException('You can only update your own courses');
        }
        Object.assign(course, updateCourseDto);
        course.updatedAt = new Date();
        if (updateCourseDto.modules) {
            course.curriculum = {
                modules: updateCourseDto.modules.map((module) => ({
                    id: this.generateId(),
                    title: module.title,
                    description: module.description,
                    lessons: module.lessons.map((lesson) => ({
                        id: this.generateId(),
                        title: lesson.title,
                        videoUrl: lesson.videoUrl,
                        duration: lesson.duration,
                        orderIndex: lesson.orderIndex,
                        isPreview: lesson.isPreview || false,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    })),
                    createdAt: new Date(),
                    updatedAt: new Date(),
                })),
            };
        }
        this.courses[courseIndex] = course;
        return this.mapToResponseDto(course);
    }
    async deleteCourse(courseId, instructorId) {
        const courseIndex = this.courses.findIndex((c) => c.id === courseId);
        if (courseIndex === -1) {
            throw new common_1.NotFoundException(`Course with ID ${courseId} not found`);
        }
        const course = this.courses[courseIndex];
        if (course.instructorId !== instructorId) {
            throw new common_1.ForbiddenException('You can only delete your own courses');
        }
        if (course.enrolledStudents > 0) {
            throw new common_1.BadRequestException('Cannot delete course with enrolled students');
        }
        this.courses.splice(courseIndex, 1);
    }
    async publishCourse(courseId, instructorId) {
        const course = this.courses.find((c) => c.id === courseId);
        if (!course) {
            throw new common_1.NotFoundException(`Course with ID ${courseId} not found`);
        }
        if (course.instructorId !== instructorId) {
            throw new common_1.ForbiddenException('You can only publish your own courses');
        }
        if (!course.curriculum.modules.length) {
            throw new common_1.BadRequestException('Course must have at least one module to be published');
        }
        course.isPublished = true;
        course.updatedAt = new Date();
        return this.mapToResponseDto(course);
    }
    async unpublishCourse(courseId, instructorId) {
        const course = this.courses.find((c) => c.id === courseId);
        if (!course) {
            throw new common_1.NotFoundException(`Course with ID ${courseId} not found`);
        }
        if (course.instructorId !== instructorId) {
            throw new common_1.ForbiddenException('You can only unpublish your own courses');
        }
        course.isPublished = false;
        course.updatedAt = new Date();
        return this.mapToResponseDto(course);
    }
    async incrementEnrolledStudents(courseId) {
        const course = this.courses.find((c) => c.id === courseId);
        if (course) {
            course.enrolledStudents++;
            course.updatedAt = new Date();
        }
    }
    async updateCourseRating(courseId, rating) {
        const course = this.courses.find((c) => c.id === courseId);
        if (course) {
            const currentTotal = (course.averageRating || 0) * course.reviewCount;
            course.reviewCount++;
            course.averageRating = (currentTotal + rating) / course.reviewCount;
            course.updatedAt = new Date();
        }
    }
    applyFilters(courses, filters) {
        return courses.filter((course) => {
            if (filters.categories && filters.categories.length > 0) {
                const hasMatchingCategory = course.categories?.some((cat) => filters.categories.includes(cat));
                if (!hasMatchingCategory)
                    return false;
            }
            if (filters.priceRange) {
                if (course.price < filters.priceRange.min ||
                    course.price > filters.priceRange.max) {
                    return false;
                }
            }
            if (filters.rating && course.averageRating) {
                if (course.averageRating < filters.rating) {
                    return false;
                }
            }
            if (filters.instructorId) {
                if (course.instructorId !== filters.instructorId) {
                    return false;
                }
            }
            if (filters.difficulty) {
                if (course.difficulty !== filters.difficulty) {
                    return false;
                }
            }
            if (filters.isPublished !== undefined) {
                if (course.isPublished !== filters.isPublished) {
                    return false;
                }
            }
            return true;
        });
    }
    sortCourses(courses, sortBy, sortOrder) {
        return courses.sort((a, b) => {
            let aValue;
            let bValue;
            switch (sortBy) {
                case 'title':
                    aValue = a.title.toLowerCase();
                    bValue = b.title.toLowerCase();
                    break;
                case 'price':
                    aValue = a.price;
                    bValue = b.price;
                    break;
                case 'rating':
                    aValue = a.averageRating || 0;
                    bValue = b.averageRating || 0;
                    break;
                case 'createdAt':
                    aValue = a.createdAt.getTime();
                    bValue = b.createdAt.getTime();
                    break;
                case 'enrolledStudents':
                    aValue = a.enrolledStudents;
                    bValue = b.enrolledStudents;
                    break;
                default:
                    aValue = a.createdAt.getTime();
                    bValue = b.createdAt.getTime();
            }
            if (sortOrder === 'asc') {
                return aValue > bValue ? 1 : -1;
            }
            else {
                return aValue < bValue ? 1 : -1;
            }
        });
    }
    mapToResponseDto(course) {
        const totalLessons = course.curriculum.modules.reduce((total, module) => total + module.lessons.length, 0);
        const totalDuration = course.curriculum.modules.reduce((total, module) => total +
            module.lessons.reduce((moduleTotal, lesson) => moduleTotal + lesson.duration, 0), 0);
        return {
            id: course.id,
            title: course.title,
            description: course.description,
            price: course.price,
            thumbnailUrl: course.thumbnailUrl,
            trailerUrl: course.trailerUrl,
            categories: course.categories,
            difficulty: course.difficulty,
            maxStudents: course.maxStudents,
            isPublished: course.isPublished,
            curriculum: course.curriculum.modules.map((module) => ({
                id: module.id,
                title: module.title,
                description: module.description,
                lessons: module.lessons.map((lesson) => ({
                    id: lesson.id,
                    title: lesson.title,
                    videoUrl: lesson.videoUrl,
                    duration: lesson.duration,
                    orderIndex: lesson.orderIndex,
                    isPreview: lesson.isPreview,
                    createdAt: lesson.createdAt,
                    updatedAt: lesson.updatedAt,
                })),
                createdAt: module.createdAt,
                updatedAt: module.updatedAt,
            })),
            instructorId: course.instructorId,
            instructorName: undefined,
            instructorAvatar: undefined,
            totalLessons,
            totalDuration,
            enrolledStudents: course.enrolledStudents,
            averageRating: course.averageRating,
            reviewCount: course.reviewCount,
            createdAt: course.createdAt,
            updatedAt: course.updatedAt,
        };
    }
    generateId() {
        return Math.random().toString(36).substr(2, 9);
    }
};
exports.CoursesService = CoursesService;
exports.CoursesService = CoursesService = __decorate([
    (0, common_1.Injectable)()
], CoursesService);
//# sourceMappingURL=courses.service.js.map