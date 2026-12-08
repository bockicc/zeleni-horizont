import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validateBody } from '../../middleware/validate.js';
import { requireAdmin } from '../../middleware/auth.js';
import { publicFormLimiter } from '../../middleware/rateLimit.js';
import { inquirySchema } from '@zeleni-horizont/shared';
import { inquiriesController } from './inquiries.controller.js';

export const inquiriesRouter = Router();

inquiriesRouter.post('/', publicFormLimiter, validateBody(inquirySchema), asyncHandler(inquiriesController.submit));
inquiriesRouter.get('/', requireAdmin, asyncHandler(inquiriesController.list));
inquiriesRouter.get('/:id', requireAdmin, asyncHandler(inquiriesController.getById));
inquiriesRouter.put('/:id', requireAdmin, asyncHandler(inquiriesController.update));
