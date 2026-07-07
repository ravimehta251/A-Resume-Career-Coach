import { Schema, model, Types, type Document } from 'mongoose';

export interface IInterviewQuestion {
  question: string;
  idealAnswer?: string;
  userAnswer?: string;
  feedback?: string;
}

export interface IInterview extends Document {
  userId: Types.ObjectId;
  role: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  generatedQuestions: IInterviewQuestion[];
  answers: IInterviewQuestion[];
  aiFeedback: Record<string, unknown>;
  score: number;
}

const interviewSchema = new Schema<IInterview>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
    generatedQuestions: [{ question: String, idealAnswer: String, userAnswer: String, feedback: String }],
    answers: [{ question: String, idealAnswer: String, userAnswer: String, feedback: String }],
    aiFeedback: { type: Schema.Types.Mixed, default: {} },
    score: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Interview = model<IInterview>('Interview', interviewSchema);
