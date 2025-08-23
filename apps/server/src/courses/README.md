# Courses Module

This module handles course management functionality including CRUD operations and user statistics.

## Structure

```
courses/
├── dto/                         # Data Transfer Objects
│   ├── create-course.dto.ts    # DTO for creating courses
│   ├── update-course.dto.ts    # DTO for updating courses
│   ├── course-response.dto.ts  # DTO for API responses
│   └── index.ts                # DTO exports
├── courses.controller.ts        # REST API endpoints
├── courses.service.ts          # Business logic
├── courses.module.ts           # Module definition
└── courses.controller.spec.ts  # Unit tests
```

## API Endpoints

All endpoints require authentication (Bearer token).

### Course Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/courses` | Create a new course |
| GET | `/courses` | Get all user's courses |
| GET | `/courses/stats` | Get user's course statistics |
| GET | `/courses/:id` | Get a specific course |
| PATCH | `/courses/:id` | Update a course |
| DELETE | `/courses/:id` | Delete a course |

### Features

1. **User-based Access Control**
   - Users can only access their own courses
   - Automatic ownership verification on all operations

2. **Course Statistics**
   - Total courses count
   - Completed courses count
   - Average progress percentage

3. **Validation**
   - UUID validation for course IDs
   - Input validation using class-validator
   - Automatic DTO validation

## DTOs

### CreateCourseDto
```typescript
{
  prompt: string;        // Required: The AI prompt
  title?: string;        // Optional: Course title
  description?: string;  // Optional: Course description
  numBites?: number;     // Optional: Number of lessons (default: 5)
}
```

### UpdateCourseDto
```typescript
{
  prompt?: string;
  title?: string;
  description?: string;
  numBites?: number;
  progress?: number;     // 0-100 percentage
}
```

### CourseResponseDto
The response includes all course fields plus:
- `id`: Course UUID
- `userId`: Owner's UUID
- `createdAt`: Creation timestamp
- `lessons`: Array of lesson objects (when included)

## Service Methods

### Core CRUD Operations
- `create()` - Create a new course with default values
- `findAll()` - Get all courses for a user (sorted by newest)
- `findOne()` - Get single course with ownership check
- `update()` - Partial update with ownership check
- `remove()` - Hard delete with ownership check

### Additional Features
- `getUserStats()` - Calculate user's learning statistics

## Error Handling

The module throws appropriate HTTP exceptions:
- `NotFoundException` - Course doesn't exist
- `ForbiddenException` - User doesn't own the course
- `BadRequestException` - Invalid input data (handled by validation pipe)
- `UnauthorizedException` - Missing or invalid auth token

## Testing

Run tests with:
```bash
npm test courses.controller.spec
```

The test suite includes:
- Unit tests for all controller methods
- Mocked service dependencies
- Test coverage for all endpoints

## Usage Example

```typescript
// In another service or controller
import { CoursesService } from './courses/courses.service';

@Injectable()
export class MyService {
  constructor(private coursesService: CoursesService) {}
  
  async getUserProgress(user: User) {
    const stats = await this.coursesService.getUserStats(user);
    return stats.averageProgress;
  }
}
```

## Notes

- Courses are hard-deleted (consider soft delete for production)
- Default `numBites` is 5 if not specified
- Progress starts at 0% for new courses
- Course IDs must be valid UUIDs
- All operations are user-scoped for security