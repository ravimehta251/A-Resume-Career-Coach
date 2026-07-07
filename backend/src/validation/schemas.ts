import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(8),
    role: z.enum(['Student', 'Admin']).optional()
  })
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8)
  })
});

export const forgotPasswordSchema = z.object({
  body: z.object({
    email: z.string().email()
  })
});

export const resetPasswordSchema = z.object({
  params: z.object({
    token: z.string().min(10)
  }),
  body: z.object({
    password: z.string().min(8)
  })
});

export const profileSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    profilePhoto: z.string().url().optional().or(z.literal('')),
    education: z.string().optional(),
    university: z.string().optional(),
    graduationYear: z.string().optional(),
    skills: z.array(z.string()).optional(),
    github: z.string().optional().or(z.literal('')),
    linkedin: z.string().optional().or(z.literal('')),
    portfolio: z.string().optional().or(z.literal(''))
  })
});

export const resumeDeleteSchema = z.object({
  body: z.object({
    resumeId: z.string().optional()
  }).optional(),
  query: z.object({
    resumeId: z.string().optional()
  }).optional()
});

export const analyzeSchema = z.object({
  body: z.object({
    resumeText: z.string().optional(),
    resumeId: z.string().optional(),
    targetRole: z.string().optional()
  })
});

export const chatSchema = z.object({
  body: z.object({
    messages: z.array(z.object({ role: z.string(), content: z.string() }))
  })
});

export const interviewSchema = z.object({
  body: z.object({
    mode: z.enum(['generate', 'evaluate']).default('generate'),
    role: z.string().min(2),
    difficulty: z.enum(['Easy', 'Medium', 'Hard']).default('Medium'),
    numberOfQuestions: z.number().int().min(1).max(20).default(5),
    answers: z.array(z.object({ question: z.string(), userAnswer: z.string() })).optional()
  })
});

export const roadmapSchema = z.object({
  body: z.object({
    targetRole: z.string().min(2),
    missingSkills: z.array(z.string()).default([]),
    weeks: z.enum(['4', '8', '12']).default('4')
  })
});

export const rewriteSchema = z.object({
  body: z.object({
    section: z.string().min(10),
    level: z.enum(['Fresher', 'Internship', 'Experienced'])
  })
});

export const coverLetterSchema = z.object({
  body: z.object({
    resumeSummary: z.string().min(10),
    jobDescription: z.string().min(10),
    companyName: z.string().min(2)
  })
});

export const adminDeleteUserSchema = z.object({
  params: z.object({
    userId: z.string().min(1)
  })
});
