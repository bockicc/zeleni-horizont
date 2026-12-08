import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validateBody } from '../../middleware/validate.js';
import { requireAdmin } from '../../middleware/auth.js';
import { authLimiter } from '../../middleware/rateLimit.js';
import { adminLoginSchema } from '@zeleni-horizont/shared';
import { authController } from './auth.controller.js';

export const authRouter = Router();

authRouter.post('/login', authLimiter, validateBody(adminLoginSchema), asyncHandler(authController.login));
authRouter.get('/me', requireAdmin, asyncHandler(authController.me));
authRouter.post('/logout', requireAdmin, asyncHandler(authController.logout));
