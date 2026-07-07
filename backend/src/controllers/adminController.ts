import type { Request, Response } from 'express';
import { User } from '../models/User.js';
import { Resume } from '../models/Resume.js';
import { Interview } from '../models/Interview.js';
import { Roadmap } from '../models/Roadmap.js';
import { ApiError } from '../utils/apiError.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listUsers = asyncHandler(async (_req: Request, res: Response) => {
  const users = await User.find().select('-password -passwordResetToken -passwordResetExpires').sort({ createdAt: -1 });
  res.status(200).json(new ApiResponse(200, 'Users loaded', users));
});

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  const { userId } = req.params;
  const deleted = await User.findByIdAndDelete(userId);
  if (!deleted) {
    throw new ApiError(404, 'User not found');
  }

  await Resume.deleteMany({ userId });
  await Interview.deleteMany({ userId });
  await Roadmap.deleteMany({ userId });

  res.status(200).json(new ApiResponse(200, 'User deleted', deleted));
});

export const analytics = asyncHandler(async (_req: Request, res: Response) => {
  const [totalUsers, totalResumes, totalInterviews, totalRoadmaps] = await Promise.all([
    User.countDocuments(),
    Resume.countDocuments(),
    Interview.countDocuments(),
    Roadmap.countDocuments()
  ]);

  const usersByRole = await User.aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }]);

  res.status(200).json(
    new ApiResponse(200, 'Analytics loaded', {
      totalUsers,
      totalResumes,
      totalInterviews,
      totalRoadmaps,
      usersByRole
    })
  );
});
