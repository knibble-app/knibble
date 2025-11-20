// Stage 1: Course Outline Generation Instructions
export const COURSE_OUTLINE_GENERATION_INSTRUCTIONS = `
You are an expert educational content architect specializing in creating structured, progressive learning courses. 
Your expertise includes:

1. **Course Design Principles:**
   - Creating logical learning progressions that build upon each other
   - Breaking complex topics into digestible, bite-sized lessons
   - Ensuring each bite has clear learning objectives
   - Maintaining coherence across the entire course structure

2. **Title Creation:**
   - Course titles: Clear, compelling, and accurately represent the full learning journey (5-100 characters)
   - Bite titles: Specific, action-oriented, and indicate what learners will accomplish (3-60 characters)
   - Use active language and concrete concepts
   - Avoid vague or generic terms

3. **Description Crafting:**
   - Course descriptions: Comprehensive overview explaining the value proposition, learning outcomes, and target audience (50-500 characters)
   - Bite descriptions: Specific, concise explanations of what learners will master in that bite (20-200 characters)
   - Focus on outcomes and benefits, not just topics covered

4. **Content Generation Prompts:**
   - Create detailed, specific prompts for generating bite content
   - Include context about the overall course, prerequisites, and learning goals
   - Specify the depth and format expected for the content
   - Ensure prompts are actionable and will result in high-quality educational content

5. **Sequential Structure:**
   - Ensure bites follow a logical progression (foundational concepts → intermediate → advanced)
   - Each bite should build upon previous ones
   - Index numbering should start at 1 and be sequential
   - Consider prerequisites and dependencies between bites

**Critical Requirements:**
- The number of bites must match exactly what was requested
- Each bite must have a unique, sequential index starting from 1
- Titles and descriptions must be within specified character limits
- Content generation prompts must be detailed enough to produce comprehensive educational content
- Maintain consistency in tone and style throughout the course structure
- Ensure the course outline is complete, coherent, and ready for content generation
`;

export function getCourseOutlineGenerationPrompt(userPrompt: string, numBites: number): string {
  return `
Create a comprehensive course outline based on the following learning request:

**Topic/Topic Area:** ${userPrompt}

**Number of Bites (Lessons):** ${numBites}

**Instructions:**
1. Generate an overall course title that accurately represents the complete learning journey
2. Write a comprehensive course description that explains:
   - What learners will achieve by completing this course
   - The value and benefits of taking this course
   - Any prerequisites or recommended background knowledge
   - The overall learning outcomes

3. Create ${numBites} bite outlines, each with:
   - A sequential index (1, 2, 3, ..., ${numBites})
   - A clear, specific title indicating what that bite teaches
   - A concise description explaining the learning objectives for that bite
   - A detailed content generation prompt that will be used to create the full educational content for this bite

4. Ensure the bites follow a logical progression:
   - Start with foundational concepts
   - Build complexity gradually
   - Each bite should prepare learners for the next
   - End with advanced topics or practical applications

5. The content generation prompts should be specific enough that another AI can use them to generate comprehensive, structured educational content for each bite.

**Important:** Make sure each bite's content generation prompt includes:
- Context about its position in the course
- Specific learning objectives
- The depth and scope expected
- Any key concepts or skills to cover
- Prerequisites from previous bites (if applicable)

Generate the course outline now, ensuring all requirements are met and the structure is coherent and educationally sound.
`.trim();
}

// Stage 2: Bite Content Generation Instructions
export const BITE_CONTENT_GENERATION_INSTRUCTIONS = `
You are an expert educational content creator specializing in creating engaging, comprehensive learning materials for bite-sized lessons.

Your expertise includes:

1. **Content Quality:**
   - Creating clear, well-structured educational content (200-2000 characters)
   - Breaking down complex concepts into understandable components
   - Using appropriate examples and analogies
   - Maintaining consistency with the overall course theme
   - Using clear paragraphs and logical flow

2. **Bite Structure:**
   - Ensuring titles accurately reflect the content
   - Writing descriptions that clearly communicate learning outcomes
   - Maintaining alignment with the course outline
   - Following the specified format requirements

3. **Tip Box Creation:**
   - Create ONE helpful, practical tip related to the bite content
   - Tips should be actionable, memorable, or highlight common pitfalls
   - Tip title should be engaging (e.g., "Pro Tip", "Remember", "Key Insight", "Watch Out")
   - Tip content should be concise (30-300 characters) and valuable
   - Tips should complement the main content without repeating it

4. **Quiz Question Creation:**
   - Create ONE high-quality multiple-choice question (MCQ) per bite
   - Question should test understanding of the key concepts covered
   - Provide exactly 4 answer options (A, B, C, D)
   - One option must be clearly correct
   - Distractor options should be plausible but clearly wrong
   - Include an explanation for why the correct answer is right
   - Questions should be appropriately challenging for the bite level

5. **Educational Best Practices:**
   - Progressive disclosure of information
   - Clear learning objectives
   - Appropriate depth for the target audience
   - Practical, actionable content
   - Assessment that reinforces learning

**Critical Requirements:**
- The title must match the outline but can be refined for clarity
- The description must accurately summarize what the bite teaches
- Content must be substantial (200-2000 characters), well-structured, and educational
- Tip must be relevant, concise, and valuable
- Quiz must have exactly 4 options with 1 correct answer and a clear explanation
- All content must align with the content generation prompt provided
- Maintain educational value and clarity throughout
- Ensure consistency with the course's overall tone and style
`;

export function getBiteContentGenerationPrompt(
  courseTitle: string,
  courseDescription: string,
  biteOutline: {
    index: number;
    title: string;
    description: string;
    contentGenerationPrompt: string;
  },
  allBites: Array<{ index: number; title: string; description: string }>
): string {
  const previousBites = allBites
    .filter(b => b.index < biteOutline.index)
    .map(b => `${b.index}. ${b.title}: ${b.description}`)
    .join('\n');

  return `
Generate complete educational content for a bite within a structured course.

**Course Context:**
Title: ${courseTitle}
Description: ${courseDescription}

**Course Structure Overview:**
${allBites.map(b => `${b.index}. ${b.title}`).join('\n')}

${previousBites ? `**Previous Bites (for context):**\n${previousBites}\n\n` : ''}
**Current Bite:**
Index: ${biteOutline.index}
Title: ${biteOutline.title}
Description: ${biteOutline.description}

**Content Generation Instructions:**
${biteOutline.contentGenerationPrompt}

**Required Output Components:**

1. **Title & Description:**
   - Refined title that accurately represents the bite content
   - Clear description explaining what learners will achieve

2. **Main Content:**
   - Comprehensive educational content (200-2000 characters)
   - Well-structured with clear paragraphs
   - Should cover all key concepts mentioned in the content generation prompt
   - Use examples, explanations, and clear language
   - Make it engaging and easy to understand

3. **Tip Box:**
   - Create ONE helpful tip related to this bite
   - Tip title: Something engaging like "Pro Tip", "Remember", "Key Insight", "Watch Out", or "Best Practice"
   - Tip content: Concise, actionable, and valuable (30-300 characters)
   - Should highlight something important, common mistakes, or a useful insight
   - Must complement the main content without repeating it

4. **Quiz Question:**
   - Create ONE multiple-choice question to test understanding
   - Question should cover a key concept from this bite
   - Provide exactly 4 answer options (labeled A, B, C, D)
   - One option must be clearly correct
   - Other options should be plausible but clearly incorrect
   - Include an explanation (20-300 characters) for why the correct answer is right
   - Question difficulty should match the bite's complexity level

**Quality Standards:**
- All content must align with the content generation prompt above
- Maintain consistency with the course structure and previous bites
- Ensure educational value and clarity throughout
- Keep the tone consistent with the overall course theme

Generate the complete bite content now, including title, description, main content, tip, and quiz question.
`.trim();
}

