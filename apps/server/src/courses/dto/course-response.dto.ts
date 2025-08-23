import { ApiProperty } from '@nestjs/swagger';
import { Lesson } from '../../database/entities';

/**
 * Response DTO for course data
 * Used to document API responses in Swagger
 */
export class CourseResponseDto {
  @ApiProperty({ description: 'Course ID', example: 'uuid-here' })
  id: string;

  @ApiProperty({ description: 'User ID who owns the course' })
  userId: string;

  @ApiProperty({ description: 'The prompt used to generate the course' })
  prompt: string;

  @ApiProperty({ description: 'Course title', required: false })
  title?: string;

  @ApiProperty({ description: 'Course description', required: false })
  description?: string;

  @ApiProperty({ description: 'Number of lessons/bites in the course', example: 5 })
  numBites: number;

  @ApiProperty({ 
    description: 'Course completion progress', 
    minimum: 0, 
    maximum: 100,
    example: 25 
  })
  progress: number;

  @ApiProperty({ description: 'Course creation timestamp' })
  createdAt: Date;

  @ApiProperty({ 
    description: 'Course lessons',
    type: 'array',
    required: false 
  })
  lessons?: Lesson[];
}