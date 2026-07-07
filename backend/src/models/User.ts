import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { Schema, model, type Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  profilePhoto: string;
  education: string;
  university: string;
  graduationYear: string;
  skills: string[];
  github: string;
  linkedin: string;
  portfolio: string;
  role: 'Student' | 'Admin';
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
  createPasswordResetToken(): string;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    profilePhoto: {
      type: String,
      default: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400'
    },
    education: { type: String, default: '' },
    university: { type: String, default: '' },
    graduationYear: { type: String, default: '' },
    skills: [{ type: String }],
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    portfolio: { type: String, default: '' },
    role: { type: String, enum: ['Student', 'Admin'], default: 'Student' },
    passwordResetToken: { type: String, select: false },
    passwordResetExpires: { type: Date, select: false }
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
    return;
  }

  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function (candidatePassword: string) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.createPasswordResetToken = function () {
  const resetToken = crypto.randomBytes(32).toString('hex');
  this.passwordResetToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  this.passwordResetExpires = new Date(Date.now() + 10 * 60 * 1000);
  return resetToken;
};

export const User = model<IUser>('User', userSchema);
