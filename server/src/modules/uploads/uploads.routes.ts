import { Router } from 'express';
import multer from 'multer';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { requireAdmin } from '../../middleware/auth.js';
import { uploadConfig } from '../../config/upload.js';
import { uploadsController } from './uploads.controller.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: uploadConfig.maxFileSizeBytes },
});

export const uploadsRouter = Router();

uploadsRouter.post('/image', requireAdmin, upload.single('file'), asyncHandler(uploadsController.uploadImage));
uploadsRouter.post('/plants/:plantId/images', requireAdmin, asyncHandler(uploadsController.addPlantImage));
uploadsRouter.delete('/plants/images/:imageId', requireAdmin, asyncHandler(uploadsController.removePlantImage));
