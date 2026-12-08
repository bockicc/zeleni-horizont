import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { requireAdmin } from '../../middleware/auth.js';
import { categoriesController } from './categories.controller.js';

export const categoriesRouter = Router();

categoriesRouter.get('/', asyncHandler(categoriesController.listPublic));
categoriesRouter.get('/slug/:slug', asyncHandler(categoriesController.getBySlug));
categoriesRouter.get('/admin/all', requireAdmin, asyncHandler(categoriesController.listAll));
categoriesRouter.post('/', requireAdmin, asyncHandler(categoriesController.create));
categoriesRouter.put('/:id', requireAdmin, asyncHandler(categoriesController.update));
categoriesRouter.delete('/:id', requireAdmin, asyncHandler(categoriesController.remove));
