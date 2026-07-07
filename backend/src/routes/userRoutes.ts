import { Router } from 'express';
import { getProfile, updateProfile } from '../controllers/userController.js';
import { protect } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { profileSchema } from '../validation/schemas.js';

const router = Router();

router.get('/profile', protect, getProfile);
router.put('/profile', protect, validate(profileSchema), updateProfile);

export default router;
