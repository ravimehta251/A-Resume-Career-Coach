import { Schema, model, Types, type Document } from 'mongoose';

export interface IResume extends Document {
  userId: Types.ObjectId;
  resumeURL: string;
  fileName: string;
  uploadDate: Date;
  extractedText: string;
  atsScore: number;
  aiFeedback: Record<string, unknown>;
  strengths: string[];
  weaknesses: string[];
  suggestedSkills: string[];
}

const resumeSchema = new Schema<IResume>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    resumeURL: { type: String, required: true },
    fileName: { type: String, required: true },
    uploadDate: { type: Date, default: Date.now },
    extractedText: { type: String, default: '' },
    atsScore: { type: Number, default: 0 },
    aiFeedback: { type: Schema.Types.Mixed, default: {} },
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    suggestedSkills: [{ type: String }]
  },
  { timestamps: true }
);

export const Resume = model<IResume>('Resume', resumeSchema);
