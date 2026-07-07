import type { Request, Response } from 'express';
import { Resume } from '../models/Resume.js';
import { ApiError } from '../utils/apiError.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { analyzeResumeWithAI, getResumeFallbackAnalysis } from '../services/aiService.js';
import { extractTextFromPdf, uploadBufferToCloudinary } from '../services/resumeService.js';
import fs from 'fs/promises';
import path from 'path';

const ensureLocalUpload = async (buffer: Buffer, fileName: string) => {
  const uploadDir = path.join(process.cwd(), 'uploads');
  await fs.mkdir(uploadDir, { recursive: true });
  const safeName = `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9.]/g, '-')}`;
  const filePath = path.join(uploadDir, safeName);
  await fs.writeFile(filePath, buffer);
  return `/uploads/${safeName}`;
};

export const uploadResume = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    throw new ApiError(400, 'Resume file is required');
  }

  const extractedText = await extractTextFromPdf(req.file.buffer);
  let resumeUrl = '';

  try {
    resumeUrl = await uploadBufferToCloudinary(req.file.buffer, req.file.originalname);
  } catch {
    resumeUrl = await ensureLocalUpload(req.file.buffer, req.file.originalname);
  }

  let aiFeedback;
  try {
    aiFeedback = await analyzeResumeWithAI(extractedText, req.body.targetRole);
  } catch (error) {
    console.warn('Resume analysis failed, saving fallback analysis:', error);
    aiFeedback = getResumeFallbackAnalysis(error instanceof Error ? error.message : undefined);
  }
  const atsScore = Number(aiFeedback.atsScore || 0);
  const strengths = Array.isArray(aiFeedback.strengths) ? (aiFeedback.strengths as string[]) : [];
  const weaknesses = Array.isArray(aiFeedback.weaknesses) ? (aiFeedback.weaknesses as string[]) : [];
  const suggestedSkills = Array.isArray(aiFeedback.suggestedSkills) ? (aiFeedback.suggestedSkills as string[]) : [];

  const resume = await Resume.create({
    userId: req.user?.id,
    resumeURL: resumeUrl,
    fileName: req.file.originalname,
    extractedText,
    atsScore,
    aiFeedback,
    strengths,
    weaknesses,
    suggestedSkills
  });

  res.status(201).json(new ApiResponse(201, 'Resume uploaded and analyzed', resume));
});

export const getResumes = asyncHandler(async (req: Request, res: Response) => {
  const resumes = await Resume.find({ userId: req.user?.id }).sort({ createdAt: -1 });
  res.status(200).json(new ApiResponse(200, 'Resumes loaded', resumes));
});

export const deleteResume = asyncHandler(async (req: Request, res: Response) => {
  const resumeId = req.body.resumeId || req.query.resumeId;
  if (!resumeId) {
    throw new ApiError(400, 'resumeId is required');
  }

  const resume = await Resume.findOneAndDelete({ _id: resumeId, userId: req.user?.id });
  if (!resume) {
    throw new ApiError(404, 'Resume not found');
  }

  res.status(200).json(new ApiResponse(200, 'Resume deleted', resume));
});
