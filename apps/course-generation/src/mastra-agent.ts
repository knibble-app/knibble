import { Agent } from '@mastra/core';
import { courseSchema, CourseOutput } from './schemas';
import { anthropic } from '@ai-sdk/anthropic';
import { 
  COURSE_GENERATION_AGENT_INSTRUCTIONS, 
  getCourseGenerationPrompt 
} from './prompts';

const courseTitleDescriptionAgent = new Agent({
  name: 'course-title-description-agent',
  instructions: COURSE_GENERATION_AGENT_INSTRUCTIONS,
  model: anthropic("claude-sonnet-4-20250514"),
});

export async function generateCourse(
  userPrompt: string,
  numBites: number
): Promise<CourseOutput> {
  const prompt = getCourseGenerationPrompt(userPrompt, numBites);
  
  const result = await courseTitleDescriptionAgent.generate(
    prompt,
    {
      output: courseSchema as any,
    }
  );
  
  let resultJSON = JSON.parse(result.text)
  console.log(resultJSON)

  return resultJSON as CourseOutput;
}
