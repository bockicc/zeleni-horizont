import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { requireAdmin } from '../../middleware/auth.js';
import { variantsController } from './variants.controller.js';

export const variantsRouter = Router();

variantsRouter.get('/plant/:plantId', requireAdmin, asyncHandler(variantsController.listByPlant));
variantsRouter.post('/plant/:plantId', requireAdmin, asyncHandler(variantsController.create));
variantsRouter.put('/:id', requireAdmin, asyncHandler(variantsController.update));
variantsRouter.delete('/:id', requireAdmin, asyncHandler(variantsController.remove));
