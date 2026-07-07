import type { Request, Response } from 'express';
import { User } from '../models/User.js';
import { ApiError } from '../utils/apiError.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const profileFields = ['name', 'profilePhoto', 'education', 'university', 'graduationYear', 'skills', 'github', 'linkedin', 'portfolio'] as const;

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.user?.id).select('-password -passwordResetToken -passwordResetExpires');

  if (!user) {
    throw new ApiError(404, 'Profile not found');
  }

  res.status(200).json(new ApiResponse(200, 'Profile loaded', user));
});

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  const updates = Object.fromEntries(
    profileFields
      .filter((field) => req.body[field] !== undefined)
      .map((field) => [field, req.body[field]])
  );

  const user = await User.findByIdAndUpdate(req.user?.id, updates, { new: true }).select('-password -passwordResetToken -passwordResetExpires');
  if (!user) {
    throw new ApiError(404, 'Profile not found');
  }

  res.status(200).json(new ApiResponse(200, 'Profile updated', user));
});
