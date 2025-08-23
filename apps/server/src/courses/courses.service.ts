import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course, User } from '../database/entities';
import { CreateCourseDto, UpdateCourseDto } from './dto';

/**
 * Service for managing courses
 * Handles CRUD operations with user-based access control
 */
@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private courseRepository: Repository<Course>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  /**
   * Create a new course for the authenticated user
   * @param createCourseDto - Course creation data
   * @param user - The authenticated user
   * @returns The created course
   */
  async create(createCourseDto: CreateCourseDto, user: User): Promise<Course> {
    const course = this.courseRepository.create({
      ...createCourseDto,
      userId: user.id,
      numBites: createCourseDto.numBites || 5, // Default to 5 bites if not specified
      progress: 0, // New courses start at 0% progress
    });

    return this.courseRepository.save(course);
  }

  /**
   * Get all courses for the authenticated user
   * @param user - The authenticated user
   * @returns Array of user's courses with lessons
   */
  async findAll(user: User): Promise<Course[]> {
    return this.courseRepository.find({
      where: { userId: user.id },
      relations: ['lessons'],
      order: { createdAt: 'DESC' }, // Most recent first
    });
  }

  /**
   * Get a single course by ID
   * Verifies user has access to the course
   * @param id - Course ID
   * @param user - The authenticated user
   * @returns The course with lessons
   * @throws NotFoundException if course doesn't exist
   * @throws ForbiddenException if user doesn't own the course
   */
  async findOne(id: string, user: User): Promise<Course> {
    const course = await this.courseRepository.findOne({
      where: { id },
      relations: ['lessons', 'user'],
    });

    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }

    // Check ownership
    if (course.userId !== user.id) {
      throw new ForbiddenException('You do not have access to this course');
    }

    return course;
  }

  /**
   * Update a course
   * Only the owner can update their course
   * @param id - Course ID
   * @param updateCourseDto - Fields to update
   * @param user - The authenticated user
   * @returns The updated course
   */
  async update(id: string, updateCourseDto: UpdateCourseDto, user: User): Promise<Course> {
    // This will verify ownership
    const course = await this.findOne(id, user);

    // Update only provided fields
    Object.assign(course, updateCourseDto);
    
    return this.courseRepository.save(course);
  }

  /**
   * Delete a course
   * Only the owner can delete their course
   * @param id - Course ID
   * @param user - The authenticated user
   * @throws NotFoundException if course doesn't exist
   * @throws ForbiddenException if user doesn't own the course
   */
  async remove(id: string, user: User): Promise<void> {
    // This will verify ownership
    const course = await this.findOne(id, user);
    
    // Hard delete - consider soft delete in production
    await this.courseRepository.remove(course);
  }

  /**
   * Get course statistics for a user
   * @param user - The authenticated user
   * @returns Statistics object
   */
  async getUserStats(user: User): Promise<{
    totalCourses: number;
    completedCourses: number;
    averageProgress: number;
  }> {
    const courses = await this.courseRepository.find({
      where: { userId: user.id },
      select: ['progress'],
    });

    const totalCourses = courses.length;
    const completedCourses = courses.filter(c => c.progress === 100).length;
    const averageProgress = courses.length > 0
      ? courses.reduce((sum, c) => sum + c.progress, 0) / courses.length
      : 0;

    return {
      totalCourses,
      completedCourses,
      averageProgress: Math.round(averageProgress),
    };
  }
}