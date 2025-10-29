import { z } from 'zod';

export const createCourseRequestSchema = z.object({
  user_prompt: z.string().min(1, 'User prompt is required'),
  num_bites: z.number().int().positive('Number of bites must be positive'),
});

export type CreateCourseRequest = z.infer<typeof createCourseRequestSchema>;

export const biteSchema = z.object({
  title: z.string(),
  description: z.string(),
  content: z.string().nullable(),
  prompt: z.string(),
  index: z.number().int(),
});

export type Bite = z.infer<typeof biteSchema>;

export const courseSchema = z.object({
  title: z.string(),
  description: z.string(),
  bites: z.array(biteSchema),
});

export type CourseOutput = z.infer<typeof courseSchema>;
