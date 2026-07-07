import { Router } from 'express';
import { analytics, deleteUser, listUsers } from '../controllers/adminController.js';
import { authorizeRoles, protect } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { adminDeleteUserSchema } from '../validation/schemas.js';

const router = Router();

router.get('/users', protect, authorizeRoles('Admin'), listUsers);
router.delete('/users/:userId', protect, authorizeRoles('Admin'), validate(adminDeleteUserSchema), deleteUser);
router.get('/analytics', protect, authorizeRoles('Admin'), analytics);

export default router;
