import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { createCourseRequestSchema } from './schemas';
import { generateCourse } from './mastra-agent';

// Load .env from project root (two levels up from src/)
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const app = express();
const PORT = process.env.COURSE_GENERATION_PORT || 3001;

app.use(express.json());

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'course-generation', timestamp: new Date().toISOString() });
});

app.post('/create_course', async (req: Request, res: Response) => {
  try {
    const validation = createCourseRequestSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        error: 'Validation failed',
        details: validation.error.format(),
      });
      return;
    }

    const { user_prompt, num_bites } = validation.data;

    const course = await generateCourse(user_prompt, num_bites);

    res.json(course);
  } catch (error) {
    console.error('Error generating course:', error);
    res.status(500).json({
      error: 'Failed to generate course',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Course generation server running on http://localhost:${PORT}`);
});

