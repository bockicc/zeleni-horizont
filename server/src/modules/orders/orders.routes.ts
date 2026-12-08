import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validateBody } from '../../middleware/validate.js';
import { requireAdmin } from '../../middleware/auth.js';
import { publicFormLimiter } from '../../middleware/rateLimit.js';
import { checkoutSchema } from '@zeleni-horizont/shared';
import { ordersController } from './orders.controller.js';

export const ordersRouter = Router();

ordersRouter.post('/', publicFormLimiter, validateBody(checkoutSchema), asyncHandler(ordersController.create));
ordersRouter.get('/number/:orderNumber', asyncHandler(ordersController.getByOrderNumber));
ordersRouter.get('/', requireAdmin, asyncHandler(ordersController.list));
ordersRouter.get('/:id', requireAdmin, asyncHandler(ordersController.getById));
ordersRouter.put('/:id/status', requireAdmin, asyncHandler(ordersController.updateStatus));
