import { Test, TestingModule } from '@nestjs/testing';
import { CoursesController } from './courses.controller';
import { CoursesService } from './courses.service';
import { User } from '../database/entities';
import { CreateCourseDto, UpdateCourseDto } from './dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { APP_GUARD } from '@nestjs/core';

describe('CoursesController', () => {
  let controller: CoursesController;
  let service: CoursesService;

  const mockUser: User = {
    id: 'user-123',
    email: 'test@example.com',
    name: 'Test User',
    createdAt: new Date(),
    courses: [],
  };

  const mockCourse = {
    id: 'course-123',
    userId: mockUser.id,
    prompt: 'Test prompt',
    title: 'Test Course',
    description: 'Test Description',
    numBites: 5,
    progress: 0,
    createdAt: new Date(),
    lessons: [],
  };

  const mockCoursesService = {
    create: jest.fn().mockResolvedValue(mockCourse),
    findAll: jest.fn().mockResolvedValue([mockCourse]),
    findOne: jest.fn().mockResolvedValue(mockCourse),
    update: jest.fn().mockResolvedValue({ ...mockCourse, progress: 50 }),
    remove: jest.fn().mockResolvedValue(undefined),
    getUserStats: jest.fn().mockResolvedValue({
      totalCourses: 5,
      completedCourses: 2,
      averageProgress: 40,
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CoursesController],
      providers: [
        {
          provide: CoursesService,
          useValue: mockCoursesService,
        },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true }) // Mock the guard to always allow
      .compile();

    controller = module.get<CoursesController>(CoursesController);
    service = module.get<CoursesService>(CoursesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new course', async () => {
      const createDto: CreateCourseDto = {
        prompt: 'Test prompt',
        title: 'Test Course',
        description: 'Test Description',
        numBites: 5,
      };

      const result = await controller.create(createDto, mockUser);

      expect(service.create).toHaveBeenCalledWith(createDto, mockUser);
      expect(result).toEqual(mockCourse);
    });
  });

  describe('findAll', () => {
    it('should return all courses for the user', async () => {
      const result = await controller.findAll(mockUser);

      expect(service.findAll).toHaveBeenCalledWith(mockUser);
      expect(result).toEqual([mockCourse]);
    });
  });

  describe('findOne', () => {
    it('should return a single course', async () => {
      const result = await controller.findOne('course-123', mockUser);

      expect(service.findOne).toHaveBeenCalledWith('course-123', mockUser);
      expect(result).toEqual(mockCourse);
    });
  });

  describe('update', () => {
    it('should update a course', async () => {
      const updateDto: UpdateCourseDto = {
        progress: 50,
      };

      const result = await controller.update('course-123', updateDto, mockUser);

      expect(service.update).toHaveBeenCalledWith('course-123', updateDto, mockUser);
      expect(result).toEqual({ ...mockCourse, progress: 50 });
    });
  });

  describe('remove', () => {
    it('should delete a course', async () => {
      await controller.remove('course-123', mockUser);

      expect(service.remove).toHaveBeenCalledWith('course-123', mockUser);
    });
  });

  describe('getUserStats', () => {
    it('should return user statistics', async () => {
      const result = await controller.getUserStats(mockUser);

      expect(service.getUserStats).toHaveBeenCalledWith(mockUser);
      expect(result).toEqual({
        totalCourses: 5,
        completedCourses: 2,
        averageProgress: 40,
      });
    });
  });
});