import type { Request, Response } from 'express';
import { Resume } from '../models/Resume.js';
import { Interview } from '../models/Interview.js';
import { Roadmap } from '../models/Roadmap.js';
import { ApiError } from '../utils/apiError.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  analyzeResumeWithAI,
  chatWithCareerCoach,
  evaluateInterviewAnswers,
  generateCoverLetter,
  generateInterviewSession,
  generateRoadmap,
  rewriteResumeSection
} from '../services/aiService.js';

export const analyzeResume = asyncHandler(async (req: Request, res: Response) => {
  const { resumeText, resumeId, targetRole } = req.body;

  let text = resumeText;
  if (!text && resumeId) {
    const resume = await Resume.findById(resumeId);
    if (!resume) {
      throw new ApiError(404, 'Resume not found');
    }
    text = resume.extractedText;
  }

  if (!text) {
    throw new ApiError(400, 'resumeText or resumeId is required');
  }

  const result = await analyzeResumeWithAI(text, targetRole);
  res.status(200).json(new ApiResponse(200, 'Resume analyzed', result));
});

export const chat = asyncHandler(async (req: Request, res: Response) => {
  const { messages } = req.body;
  const result = await chatWithCareerCoach(messages || []);
  res.status(200).json(new ApiResponse(200, 'Chat response generated', result));
});

export const interview = asyncHandler(async (req: Request, res: Response) => {
  const { mode, role, difficulty = 'Medium', numberOfQuestions = 5, answers = [] } = req.body;

  if (mode === 'generate') {
    const generated = await generateInterviewSession(role, difficulty, numberOfQuestions);
    const interviewDoc = await Interview.create({
      userId: req.user?.id,
      role,
      difficulty,
      generatedQuestions: (generated.questions as Array<{ question: string; idealAnswer: string }>) || []
    });

    res.status(200).json(new ApiResponse(200, 'Interview questions generated', interviewDoc));
    return;
  }

  const feedback = await evaluateInterviewAnswers(role, difficulty, answers);
  const interviewDoc = await Interview.create({
    userId: req.user?.id,
    role,
    difficulty,
    answers,
    aiFeedback: feedback,
    score: Number(feedback.score || 0)
  });

  res.status(200).json(new ApiResponse(200, 'Interview answers evaluated', interviewDoc));
});

export const roadmap = asyncHandler(async (req: Request, res: Response) => {
  const { targetRole, missingSkills = [], weeks = '4' } = req.body;
  const result = await generateRoadmap(targetRole, missingSkills, Number(weeks));
  const roadmapDoc = await Roadmap.create({
    userId: req.user?.id,
    targetRole,
    missingSkills: (result.missingSkills as string[]) || missingSkills,
    weeklyPlan: (result.weeklyPlan as Array<Record<string, unknown>>) || []
  });

  res.status(200).json(new ApiResponse(200, 'Roadmap generated', roadmapDoc));
});

export const interviewHistory = asyncHandler(async (req: Request, res: Response) => {
  const interviews = await Interview.find({ userId: req.user?.id }).sort({ createdAt: -1 });
  res.status(200).json(new ApiResponse(200, 'Interview history loaded', interviews));
});

export const roadmapHistory = asyncHandler(async (req: Request, res: Response) => {
  const roadmaps = await Roadmap.find({ userId: req.user?.id }).sort({ createdAt: -1 });
  res.status(200).json(new ApiResponse(200, 'Roadmap history loaded', roadmaps));
});

export const rewrite = asyncHandler(async (req: Request, res: Response) => {
  const { section, level } = req.body;
  const result = await rewriteResumeSection(section, level);
  res.status(200).json(new ApiResponse(200, 'Resume section rewritten', result));
});

export const coverLetter = asyncHandler(async (req: Request, res: Response) => {
  const result = await generateCoverLetter(req.body);
  res.status(200).json(new ApiResponse(200, 'Cover letter generated', result));
});
