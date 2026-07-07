import { Schema, model, Types, type Document } from 'mongoose';

export interface IWeeklyPlanItem {
  week: number;
  focus: string;
  topics: string[];
  projects: string[];
  resources: string[];
  dailyGoals: string[];
}

export interface IRoadmap extends Document {
  userId: Types.ObjectId;
  targetRole: string;
  missingSkills: string[];
  weeklyPlan: IWeeklyPlanItem[];
}

const roadmapSchema = new Schema<IRoadmap>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    targetRole: { type: String, required: true },
    missingSkills: [{ type: String }],
    weeklyPlan: [
      {
        week: Number,
        focus: String,
        topics: [{ type: String }],
        projects: [{ type: String }],
        resources: [{ type: String }],
        dailyGoals: [{ type: String }]
      }
    ]
  },
  { timestamps: true }
);

export const Roadmap = model<IRoadmap>('Roadmap', roadmapSchema);
