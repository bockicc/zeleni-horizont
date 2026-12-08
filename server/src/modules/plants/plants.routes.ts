import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { requireAdmin } from '../../middleware/auth.js';
import { plantsController } from './plants.controller.js';

export const plantsRouter = Router();

plantsRouter.get('/', asyncHandler(plantsController.list));
plantsRouter.get('/slug/:slug', asyncHandler(plantsController.getBySlug));
plantsRouter.get('/admin/all', requireAdmin, asyncHandler(plantsController.listAdmin));
plantsRouter.get('/admin/slug/:slug', requireAdmin, asyncHandler(plantsController.getBySlugAdmin));
plantsRouter.post('/', requireAdmin, asyncHandler(plantsController.create));
plantsRouter.put('/:id', requireAdmin, asyncHandler(plantsController.update));
plantsRouter.delete('/:id', requireAdmin, asyncHandler(plantsController.remove));
