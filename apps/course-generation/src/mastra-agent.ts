import { Agent } from '@mastra/core';
import { anthropic } from '@ai-sdk/anthropic';
import { 
  COURSE_OUTLINE_GENERATION_INSTRUCTIONS,
  BITE_CONTENT_GENERATION_INSTRUCTIONS,
  getCourseOutlineGenerationPrompt,
  getBiteContentGenerationPrompt,
} from './prompts';
import {
  courseOutlineSchema,
  biteContentSchema,
  courseOutputSchema,
  CourseOutline,
  BiteContent,
  CourseOutput,
} from './schemas';

// Stage 1: Course Outline Generation Agent
const courseOutlineAgent = new Agent({
  name: 'course-outline-generation-agent',
  instructions: COURSE_OUTLINE_GENERATION_INSTRUCTIONS,
  model: anthropic("claude-sonnet-4-20250514"),
});

// Stage 2: Bite Content Generation Agent
const biteContentAgent = new Agent({
  name: 'bite-content-generation-agent',
  instructions: BITE_CONTENT_GENERATION_INSTRUCTIONS,
  model: anthropic("claude-sonnet-4-20250514"),
});

/**
 * Stage 1: Generate and validate course outline
 * Creates the overall course structure with titles, descriptions, and content generation prompts
 */
async function generateCourseOutline(
  userPrompt: string,
  numBites: number
): Promise<CourseOutline> {
  console.log(`[Stage 1] Generating course outline for: "${userPrompt}" with ${numBites} bites...`);
  
  const prompt = getCourseOutlineGenerationPrompt(userPrompt, numBites);
  
  const result = await courseOutlineAgent.generate(prompt, {
    output: courseOutlineSchema as any,
  });
  
  // Mastra should return structured output via result.text
  // Handle both string JSON and already parsed objects
  let outline: CourseOutline;
  try {
    if (typeof result.text === 'string') {
      outline = JSON.parse(result.text);
    } else {
      outline = result.text as CourseOutline;
    }
  } catch (error) {
    throw new Error(`Failed to parse course outline: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
  
  // Validate with Zod schema to ensure structure is correct
  const validation = courseOutlineSchema.safeParse(outline);
  if (!validation.success) {
    console.error('Schema validation failed:', validation.error.format());
    throw new Error(`Course outline validation failed: ${validation.error.message}`);
  }
  
  outline = validation.data;
  
  // Validate the outline matches expected number of bites
  if (outline.bites.length !== numBites) {
    throw new Error(
      `Course outline validation failed: Expected ${numBites} bites, but got ${outline.bites.length}`
    );
  }
  
  console.log(`[Stage 1] ✓ Course outline generated: "${outline.title}"`);
  console.log(`[Stage 1] ✓ Validated ${outline.bites.length} bites`);
  
  return outline;
}

/**
 * Stage 2: Generate and validate content for a single bite
 * Creates the detailed content (title, description) for each bite
 */
async function generateBiteContent(
  courseTitle: string,
  courseDescription: string,
  biteOutline: CourseOutline['bites'][0],
  allBites: CourseOutline['bites']
): Promise<BiteContent> {
  console.log(`[Stage 2] Generating content for bite ${biteOutline.index}: "${biteOutline.title}"...`);
  
  const prompt = getBiteContentGenerationPrompt(
    courseTitle,
    courseDescription,
    biteOutline,
    allBites
  );
  
  const result = await biteContentAgent.generate(prompt, {
    output: biteContentSchema as any,
  });
  
  // Parse the result
  let content: BiteContent;
  try {
    if (typeof result.text === 'string') {
      content = JSON.parse(result.text);
    } else {
      content = result.text as BiteContent;
    }
  } catch (error) {
    throw new Error(`Failed to parse bite content for bite ${biteOutline.index}: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
  
  // Validate with Zod schema
  const validation = biteContentSchema.safeParse(content);
  if (!validation.success) {
    console.error(`Schema validation failed for bite ${biteOutline.index}:`, validation.error.format());
    throw new Error(`Bite content validation failed for bite ${biteOutline.index}: ${validation.error.message}`);
  }
  
  content = validation.data;
  console.log(`[Stage 2] ✓ Content generated for bite ${biteOutline.index}: "${content.title}"`);
  console.log(`  - Content length: ${content.content.length} characters`);
  console.log(`  - Tip: "${content.tip.title}"`);
  console.log(`  - Quiz: "${content.quiz.question.substring(0, 60)}..."`);
  
  return content;
}

/**
 * Main function: Generate complete course with two-stage validation
 * 
 * Stage 1: Generate course outline (validated with Mastra)
 * Stage 2: For each bite, generate content (validated with Mastra)
 * 
 * @param userPrompt - The topic or learning area
 * @param numBites - Number of bites (lessons) to create
 * @returns Complete course with outline and content
 */
export async function generateCourse(
  userPrompt: string,
  numBites: number
): Promise<CourseOutput> {
  console.log('\n=== Starting Course Generation ===');
  console.log(`Topic: "${userPrompt}"`);
  console.log(`Number of Bites: ${numBites}\n`);
  
  try {
    // Stage 1: Generate and validate course outline
    const outline = await generateCourseOutline(userPrompt, numBites);
    
    // Stage 2: Generate content for each bite (sequentially to maintain context)
    console.log(`\n[Stage 2] Generating content for ${outline.bites.length} bites...`);
    const biteContents: BiteContent[] = [];
    
    for (const biteOutline of outline.bites) {
      const content = await generateBiteContent(
        outline.title,
        outline.description,
        biteOutline,
        outline.bites
      );
      biteContents.push(content);
      
      // Small delay to avoid rate limiting (optional)
      if (biteOutline.index < outline.bites.length) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }
    
    // Combine outline with content
    const courseOutput: CourseOutput = {
      title: outline.title,
      description: outline.description,
      bites: outline.bites.map((biteOutline, index) => ({
        index: biteOutline.index,
        title: biteOutline.title,
        description: biteOutline.description,
        contentGenerationPrompt: biteOutline.contentGenerationPrompt,
        content: biteContents[index],
      })),
    };
    
    // Final validation
    const validation = courseOutputSchema.safeParse(courseOutput);
    if (!validation.success) {
      console.error('Final validation failed:', validation.error);
      throw new Error('Generated course does not match expected schema');
    }
    
    console.log('\n=== Course Generation Complete ===');
    console.log(`✓ Course: "${courseOutput.title}"`);
    console.log(`✓ Generated ${courseOutput.bites.length} bites with content\n`);
    
    return courseOutput;
  } catch (error) {
    console.error('\n❌ Course generation failed:', error);
    throw error;
  }
}
