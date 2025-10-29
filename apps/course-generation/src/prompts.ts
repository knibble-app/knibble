export const COURSE_GENERATION_AGENT_INSTRUCTIONS = `
  You are an expert at creating compelling course titles and descriptions.
  You specialize in crafting clear, engaging titles and comprehensive descriptions for educational content that help learners understand what they will learn. 
  Each bite should have a clear title, description and a prompt to generate the content for the bite.
  Also include an overall title for the whole course and description for the whole course.
  Titles should be short and concise, 2-3 words.
  Descriptions should be concise, 8-10 words.
  Only populate the following fields and leave the result empty, courese title and description, and bites title and descriptions and indexes and prompts.
  Leave all other fields empty.
`;

export function getCourseGenerationPrompt(userPrompt: string, numBites: number): string {
  return `Create the titles and descriptions for a structured course with ${numBites} bites (lessons) based on this prompt: ${userPrompt}`;
}

