import { Router } from 'express';
import { deleteResume, getResumes, uploadResume } from '../controllers/resumeController.js';
import { protect } from '../middlewares/auth.js';
import { upload } from '../middlewares/upload.js';
import { validate } from '../middlewares/validate.js';
import { resumeDeleteSchema } from '../validation/schemas.js';

const router = Router();

router.post('/upload', protect, upload.single('resume'), uploadResume);
router.get('/', protect, getResumes);
router.delete('/', protect, validate(resumeDeleteSchema), deleteResume);

export default router;
