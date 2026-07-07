import { Router } from 'express';
import { analyzeResume, chat, coverLetter, interview, interviewHistory, roadmap, roadmapHistory, rewrite } from '../controllers/aiController.js';
import { protect } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import {
  analyzeSchema,
  chatSchema,
  coverLetterSchema,
  interviewSchema,
  roadmapSchema,
  rewriteSchema
} from '../validation/schemas.js';

const router = Router();

router.post('/analyze', protect, validate(analyzeSchema), analyzeResume);
router.post('/chat', protect, validate(chatSchema), chat);
router.post('/interview', protect, validate(interviewSchema), interview);
router.post('/roadmap', protect, validate(roadmapSchema), roadmap);
router.post('/rewrite', protect, validate(rewriteSchema), rewrite);
router.post('/cover-letter', protect, validate(coverLetterSchema), coverLetter);
router.get('/interviews', protect, interviewHistory);
router.get('/roadmaps', protect, roadmapHistory);

export default router;
