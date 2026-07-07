import crypto from 'crypto';
import { Request, Response } from 'express';
import { User } from '../models/User.js';
import { ApiError } from '../utils/apiError.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { signToken } from '../utils/jwt.js';
import { sendEmail } from '../services/emailService.js';
import { env } from '../config/env.js';

const createAuthResponse = (user: { _id: string; name: string; email: string; role: string }) => {
  const token = signToken({ id: user._id, email: user.email, role: user.role });
  return { token, user };
};

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password, role } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(400, 'User already exists');
  }

  const user = await User.create({ name, email, password, role: role || 'Student' });
  const auth = createAuthResponse({ ...user.toObject(), _id: user._id.toString() });

  res.status(201).json(new ApiResponse(201, 'User registered successfully', auth));
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const auth = createAuthResponse({ ...user.toObject(), _id: user._id.toString() });
  res.status(200).json(new ApiResponse(200, 'Login successful', auth));
});

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  res.status(200).json(new ApiResponse(200, 'Logout successful', null));
});

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  const { email } = req.body;
  const user = await User.findOne({ email }).select('+passwordResetToken +passwordResetExpires');

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  const resetToken = user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${env.clientUrl}/reset-password/${resetToken}`;
  await sendEmail(
    user.email,
    'Reset your password',
    `<p>You requested a password reset for AI Resume & Career Coach.</p><p>Reset link: <a href="${resetUrl}">${resetUrl}</a></p>`
  );

  res.status(200).json(new ApiResponse(200, 'Password reset email sent', { resetUrl }));
});

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  const { token } = req.params;
  const { password } = req.body;

  const hashedToken = crypto.createHash('sha256').update(String(token)).digest('hex');
  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: new Date() }
  }).select('+passwordResetToken +passwordResetExpires +password');

  if (!user) {
    throw new ApiError(400, 'Reset token is invalid or expired');
  }

  user.password = password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  res.status(200).json(new ApiResponse(200, 'Password reset successful', null));
});
