import { getMistralClient, getMistralModel } from '../config/mistral.js';

const parseJson = <T>(text: string): T => {
  const cleaned = text
    .replace(/```json/g, '')
    .replace(/```/g, '')
    .trim();

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1)) as T;
    }

    throw new Error('AI response was not valid JSON');
  }
};

const generateText = async (prompt: string): Promise<string> => {
  const client = getMistralClient();
  const response = await client.chat.complete({
    model: getMistralModel(),
    messages: [{ role: 'user', content: prompt }]
  });

  const content = response.choices?.[0]?.message?.content;
  if (!content) throw new Error('Empty response from Mistral AI');
  return typeof content === 'string' ? content : JSON.stringify(content);
};

export const analyzeResumeWithAI = async (resumeText: string, targetRole?: string) => {
  const role = targetRole || 'general software roles';
  const prompt = `You are a strict ATS (Applicant Tracking System) scanner and resume expert. Analyze the resume below for the target role: "${role}".

Score the resume HONESTLY using these weighted criteria:
- Keyword match for "${role}" (30 pts): Does it contain relevant skills, tools, and technologies for this role?
- Work experience quality (25 pts): Are achievements quantified? Are roles relevant?
- Education & certifications (15 pts): Relevant degree or certifications present?
- Resume structure & formatting (15 pts): Clear sections (Summary, Experience, Skills, Education)? Proper formatting?
- Grammar, clarity, and length (15 pts): No typos, concise, appropriate length?

Deduct points harshly for: missing sections, generic bullet points, no quantified achievements, irrelevant content, spelling errors, overly short or long resume.

A blank or near-empty resume MUST score below 20. A weak resume should score 30-50. An average resume 50-70. A good resume 70-85. An exceptional resume 85-100.

DO NOT default to 85. Be specific and harsh. Vary the score based on actual content quality.

Return ONLY a valid JSON object with exactly these keys:
{
  "atsScore": <integer 0-100>,
  "strengths": [<string>, ...],
  "weaknesses": [<string>, ...],
  "suggestedSkills": [<string>, ...],
  "actionableSuggestions": [<string>, ...],
  "formattingIssues": [<string>, ...],
  "missingSections": [<string>, ...],
  "summary": "<string>"
}

Resume text:
${resumeText}`;

  const text = await generateText(prompt);
  const result = parseJson<Record<string, unknown>>(text);

  // Enforce atsScore is a valid integer between 0-100
  const raw = Number(result.atsScore);
  result.atsScore = Number.isFinite(raw) ? Math.min(100, Math.max(0, Math.round(raw))) : 0;

  return result;
};

export const getResumeFallbackAnalysis = (reason?: string) => ({
  atsScore: 0,
  strengths: [] as string[],
  weaknesses: ['AI analysis is temporarily unavailable'],
  suggestedSkills: [] as string[],
  actionableSuggestions: [
    'Re-run analysis after configuring a valid Mistral API key',
    'Check that the resume PDF text is readable',
    'Verify the AI response format in the backend logs'
  ],
  formattingIssues: [] as string[],
  missingSections: [] as string[],
  summary: reason || 'Resume uploaded successfully, but AI analysis could not be completed.'
});

export const chatWithCareerCoach = async (messages: Array<{ role: string; content: string }>) => {
  const prompt = `You are a helpful AI career coach. Respond professionally and concisely. Context: ${JSON.stringify(messages)}`;
  const text = await generateText(prompt);
  return { reply: text.trim() };
};

export const generateInterviewSession = async (role: string, difficulty: string, numberOfQuestions: number) => {
  const prompt = `Generate STRICT JSON only with keys questions (array of objects with question and idealAnswer) for a ${difficulty} interview for ${role}. Provide exactly ${numberOfQuestions} questions.`;
  const text = await generateText(prompt);
  return parseJson<Record<string, unknown>>(text);
};

export const evaluateInterviewAnswers = async (role: string, difficulty: string, answers: Array<{ question: string; userAnswer: string }>) => {
  const prompt = `Evaluate this interview response set for a ${difficulty} ${role} interview. Return STRICT JSON only with keys score (number 0-100), feedback (string), technicalAccuracy (string), communication (string), confidence (string), improvementSuggestions (string[]). Answers: ${JSON.stringify(answers)}`;
  const text = await generateText(prompt);
  return parseJson<Record<string, unknown>>(text);
};

export const generateRoadmap = async (targetRole: string, missingSkills: string[], weeks: number) => {
  const prompt = `Create STRICT JSON only with keys missingSkills (string[]), weeklyPlan (array of ${weeks} items), where each item has week, focus, topics, projects, resources, dailyGoals. Target role: ${targetRole}. Missing skills: ${missingSkills.join(', ')}`;
  const text = await generateText(prompt);
  return parseJson<Record<string, unknown>>(text);
};

export const rewriteResumeSection = async (section: string, level: 'Fresher' | 'Internship' | 'Experienced') => {
  const prompt = `Rewrite this resume section for a ${level} candidate in a professional ATS-friendly way. Return STRICT JSON only with keys version1, version2, version3. Section: ${section}`;
  const text = await generateText(prompt);
  return parseJson<Record<string, unknown>>(text);
};

export const generateCoverLetter = async (payload: {
  resumeSummary: string;
  jobDescription: string;
  companyName: string;
}) => {
  const prompt = `Write a professional cover letter. Return STRICT JSON only with keys subject and coverLetter. Resume summary: ${payload.resumeSummary}. Job description: ${payload.jobDescription}. Company: ${payload.companyName}`;
  const text = await generateText(prompt);
  return parseJson<Record<string, unknown>>(text);
};
