import { z } from 'zod';

// Input validation schema
export const createCourseRequestSchema = z.object({
  user_prompt: z.string().min(1, 'User prompt is required'),
  num_bites: z.number().int().positive().max(20, 'Number of bites cannot exceed 20'),
});

export type CreateCourseRequest = z.infer<typeof createCourseRequestSchema>;

// Stage 1: Course Outline Schema (generated first, then validated)
export const biteOutlineSchema = z.object({
  index: z.number().int().positive().describe('Sequential index of the bite (1, 2, 3, etc.)'),
  title: z.string().min(3).max(60).describe('Short, engaging title for the bite (3-60 characters)'),
  description: z.string().min(20).max(200).describe('Clear description of what the bite covers (20-200 characters)'),
  contentGenerationPrompt: z.string().min(50).describe('Detailed prompt to generate the full content for this bite (minimum 50 characters)'),
});

export type BiteOutline = z.infer<typeof biteOutlineSchema>;

export const courseOutlineSchema = z.object({
  title: z.string().min(5).max(100).describe('Overall course title (5-100 characters)'),
  description: z.string().min(50).max(500).describe('Comprehensive course description explaining the learning objectives (50-500 characters)'),
  bites: z.array(biteOutlineSchema).min(1).describe('Array of bite outlines that make up the course structure'),
});

export type CourseOutline = z.infer<typeof courseOutlineSchema>;

// MCQ Question Schema for quizzes
export const quizQuestionSchema = z.object({
  question: z.string().min(10).max(300).describe('The question text'),
  options: z.array(z.string().min(1).max(200)).length(4).describe('Array of exactly 4 answer options'),
  correctAnswerIndex: z.number().int().min(0).max(3).describe('Index (0-3) of the correct answer'),
  explanation: z.string().min(20).max(300).describe('Explanation of why the correct answer is right'),
});

export type QuizQuestion = z.infer<typeof quizQuestionSchema>;

// Stage 2: Bite Content Schema (generated for each bite individually)
export const biteContentSchema = z.object({
  title: z.string().min(3).max(60).describe('Title of the bite'),
  description: z.string().min(20).max(200).describe('Description of the bite'),
  content: z.string().min(200).max(2000).describe('Main educational content for the bite (200-2000 characters). Should be well-structured, clear, and educational.'),
  tip: z.object({
    title: z.string().min(5).max(50).describe('Title for the tip box (e.g., "Pro Tip", "Remember", "Important")'),
    content: z.string().min(30).max(300).describe('The tip content that will be displayed in a tip box in the UI'),
  }).describe('A helpful tip related to the bite content, displayed as a structured box in the UI'),
  quiz: quizQuestionSchema.describe('A single multiple-choice question to test understanding of the bite'),
});

export type BiteContent = z.infer<typeof biteContentSchema>;

// Final Course Output Schema (combines outline with content)
export const biteOutputSchema = z.object({
  index: z.number().int().positive(),
  title: z.string(),
  description: z.string(),
  contentGenerationPrompt: z.string(),
  content: biteContentSchema,
});

export type BiteOutput = z.infer<typeof biteOutputSchema>;

export const courseOutputSchema = z.object({
  title: z.string(),
  description: z.string(),
  bites: z.array(biteOutputSchema),
});

export type CourseOutput = z.infer<typeof courseOutputSchema>;
