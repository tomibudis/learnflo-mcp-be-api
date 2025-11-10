# LearnFlo API Documentation

## Overview

LearnFlo is a modern, AI-powered mini course platform that enables creators to upload videos, automatically generate course descriptions using AI, publish courses publicly, manage enrollments, and provide an engaging learning experience.

## Base URL

```
http://localhost:3000
```

## Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## API Endpoints

### Health Check

#### GET /health
Check if the API is running.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Users

#### GET /users
Get all users (admin only).

#### GET /users/:id
Get user by ID.

#### POST /users
Create a new user.

#### PATCH /users/:id
Update user.

#### DELETE /users/:id
Delete user.

### Courses

#### POST /courses
Create a new course.

**Request Body:**
```json
{
  "title": "Complete JavaScript Course",
  "description": "Learn JavaScript from scratch to advanced concepts",
  "price": 9900,
  "thumbnailUrl": "https://example.com/thumbnail.jpg",
  "trailerUrl": "https://example.com/trailer.mp4",
  "categories": ["Programming", "JavaScript"],
  "difficulty": "beginner",
  "maxStudents": 1000,
  "isPublished": false,
  "modules": [
    {
      "title": "Introduction to JavaScript",
      "description": "Learn the basics of JavaScript",
      "lessons": [
        {
          "title": "What is JavaScript?",
          "videoUrl": "https://example.com/video1.mp4",
          "duration": 600,
          "orderIndex": 0,
          "isPreview": true
        }
      ]
    }
  ]
}
```

**Response:**
```json
{
  "id": "course-123",
  "title": "Complete JavaScript Course",
  "description": "Learn JavaScript from scratch to advanced concepts",
  "price": 9900,
  "thumbnailUrl": "https://example.com/thumbnail.jpg",
  "trailerUrl": "https://example.com/trailer.mp4",
  "categories": ["Programming", "JavaScript"],
  "difficulty": "beginner",
  "maxStudents": 1000,
  "isPublished": false,
  "curriculum": [
    {
      "id": "module-123",
      "title": "Introduction to JavaScript",
      "description": "Learn the basics of JavaScript",
      "lessons": [
        {
          "id": "lesson-123",
          "title": "What is JavaScript?",
          "videoUrl": "https://example.com/video1.mp4",
          "duration": 600,
          "orderIndex": 0,
          "isPreview": true,
          "createdAt": "2024-01-01T00:00:00.000Z",
          "updatedAt": "2024-01-01T00:00:00.000Z"
        }
      ],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "instructorId": "user-123",
  "instructorName": "John Doe",
  "instructorAvatar": "https://example.com/avatar.jpg",
  "totalLessons": 1,
  "totalDuration": 600,
  "enrolledStudents": 0,
  "averageRating": null,
  "reviewCount": 0,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### GET /courses
Get all published courses with filtering and pagination.

**Query Parameters:**
- `query` (optional): Search query
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20, max: 100)
- `sortBy` (optional): Sort by field (title, price, rating, createdAt, enrolledStudents)
- `sortOrder` (optional): Sort order (asc, desc)

**Response:**
```json
{
  "courses": [
    {
      "id": "course-123",
      "title": "Complete JavaScript Course",
      "description": "Learn JavaScript from scratch to advanced concepts",
      "price": 9900,
      "thumbnailUrl": "https://example.com/thumbnail.jpg",
      "trailerUrl": "https://example.com/trailer.mp4",
      "categories": ["Programming", "JavaScript"],
      "difficulty": "beginner",
      "maxStudents": 1000,
      "isPublished": true,
      "curriculum": [...],
      "instructorId": "user-123",
      "instructorName": "John Doe",
      "instructorAvatar": "https://example.com/avatar.jpg",
      "totalLessons": 10,
      "totalDuration": 3600,
      "enrolledStudents": 150,
      "averageRating": 4.5,
      "reviewCount": 25,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 50,
    "totalPages": 3
  }
}
```

#### GET /courses/:id
Get a specific course by ID.

#### GET /courses/instructor/:instructorId
Get all courses by instructor ID.

#### PATCH /courses/:id
Update a course.

#### DELETE /courses/:id
Delete a course.

#### POST /courses/:id/publish
Publish a course.

#### POST /courses/:id/unpublish
Unpublish a course.

### Enrollments

#### POST /enrollments
Enroll in a course.

**Request Body:**
```json
{
  "courseId": "course-123",
  "paymentIntentId": "pi_1234567890",
  "couponCode": "SAVE20"
}
```

**Response:**
```json
{
  "id": "enrollment-123",
  "userId": "user-456",
  "courseId": "course-123",
  "courseTitle": "Complete JavaScript Course",
  "instructorId": "user-123",
  "instructorName": "John Doe",
  "status": "active",
  "enrolledAt": "2024-01-01T00:00:00.000Z",
  "completedAt": null,
  "lastAccessedAt": "2024-01-01T00:00:00.000Z",
  "progressPercentage": 0,
  "totalLessons": 10,
  "completedLessons": 0,
  "totalTimeSpent": 0,
  "paymentAmount": 9900,
  "paymentCurrency": "USD",
  "paymentStatus": "completed"
}
```

#### GET /enrollments/my-enrollments
Get current user's enrollments.

#### GET /enrollments/:id
Get a specific enrollment by ID.

#### GET /enrollments/check/:courseId
Check if user is enrolled in a course.

**Response:**
```json
{
  "isEnrolled": true
}
```

#### POST /enrollments/:id/progress
Update enrollment progress.

**Request Body:**
```json
{
  "completedLessons": 5,
  "totalTimeSpent": 1800
}
```

#### DELETE /enrollments/:id
Cancel an enrollment.

#### POST /enrollments/:id/refund
Refund an enrollment (admin only).

#### GET /enrollments/course/:courseId/stats
Get course enrollment statistics (instructor only).

**Response:**
```json
{
  "totalEnrollments": 150,
  "activeEnrollments": 120,
  "completedEnrollments": 30,
  "averageProgress": 65,
  "averageCompletionTime": 14
}
```

### AI Services

#### POST /ai/analyze-video
Analyze video content using AI.

**Request Body:**
```json
{
  "videoUrl": "https://example.com/video.mp4",
  "videoMetadata": {
    "duration": 1800,
    "size": 50000000,
    "format": "mp4",
    "resolution": "1920x1080",
    "bitrate": 2000000
  },
  "language": "en"
}
```

**Response:**
```json
{
  "descriptions": [
    "Learn JavaScript fundamentals with this comprehensive tutorial. Perfect for beginners who want to master the basics.",
    "Master JavaScript through hands-on examples and practical exercises. This course covers everything you need to know.",
    "Transform your JavaScript skills with expert guidance and real-world applications. Includes downloadable resources and exercises."
  ],
  "suggestedTags": ["javascript", "programming", "tutorial", "learning"],
  "estimatedDuration": 1800,
  "contentSummary": "This video covers essential JavaScript concepts, providing a solid foundation for learners.",
  "suggestedTitle": "Complete JavaScript Course",
  "suggestedCategories": ["Technology"],
  "suggestedDifficulty": "beginner"
}
```

#### POST /ai/generate-description
Generate course description from videos.

**Request Body:**
```json
{
  "videoUrls": [
    "https://example.com/video1.mp4",
    "https://example.com/video2.mp4"
  ],
  "language": "en"
}
```

#### POST /ai/suggest-tags
Suggest tags for video content.

**Request Body:**
```json
{
  "videoUrl": "https://example.com/video.mp4",
  "existingTags": ["javascript"]
}
```

#### POST /ai/suggest-title
Suggest course title from videos.

**Request Body:**
```json
{
  "videoUrls": [
    "https://example.com/video1.mp4",
    "https://example.com/video2.mp4"
  ],
  "language": "en"
}
```

#### POST /ai/suggest-categories
Suggest course categories from videos.

**Request Body:**
```json
{
  "videoUrls": [
    "https://example.com/video1.mp4",
    "https://example.com/video2.mp4"
  ]
}
```

#### POST /ai/determine-difficulty
Determine course difficulty level from videos.

**Request Body:**
```json
{
  "videoUrls": [
    "https://example.com/video1.mp4",
    "https://example.com/video2.mp4"
  ]
}
```

**Response:**
```json
"beginner"
```

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": {
      "field": "title",
      "message": "Title is required"
    }
  }
}
```

## Common HTTP Status Codes

- `200` - Success
- `201` - Created
- `204` - No Content
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `500` - Internal Server Error

## Rate Limiting

API requests are rate-limited to prevent abuse:
- 100 requests per minute per IP address
- 1000 requests per hour per authenticated user

## Pagination

List endpoints support pagination with the following parameters:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20, max: 100)

Response includes pagination metadata:
```json
{
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

## Testing

Each module includes a test endpoint for smoke testing:

- `GET /health/admin/test`
- `GET /courses/admin/test`
- `GET /enrollments/admin/test`
- `GET /ai/admin/test`

## Development

To run the API locally:

```bash
# Install dependencies
npm install

# Start development server
npm run start:dev

# Run tests
npm run test

# Run e2e tests
npm run test:e2e
```

## Environment Variables

Create a `.env` file with the following variables:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/learnflo

# JWT
JWT_SECRET=your-jwt-secret
JWT_EXPIRES_IN=7d

# AI Services
OPENAI_API_KEY=your-openai-api-key
CLAUDE_API_KEY=your-claude-api-key

# Payment
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=your-stripe-webhook-secret

# Storage
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=learnflo-videos
```

## Next Steps

This API provides the core functionality for the LearnFlo platform. Future enhancements include:

1. **Bookmarks Module** - Student bookmarking functionality
2. **Progress Module** - Detailed learning progress tracking
3. **Payments Module** - Stripe integration for course purchases
4. **Reviews Module** - Course ratings and reviews
5. **Analytics Module** - Instructor and student analytics
6. **Live Streaming** - Real-time classes with chat
7. **Mobile App** - React Native mobile application
8. **Advanced Search** - Elasticsearch integration
9. **CDN Integration** - Video delivery optimization
10. **Webhooks** - Third-party integrations
