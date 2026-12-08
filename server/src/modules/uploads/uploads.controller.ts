import type { Request, Response } from 'express';
import { uploadsService } from './uploads.service.js';
import { HttpError } from '../../utils/httpError.js';

export const uploadsController = {
  async uploadImage(req: Request, res: Response) {
    const file = req.file;
    if (!file) throw new HttpError(400, 'Fajl nije prosleđen.', 'MISSING_FILE');
    const result = uploadsService.saveImageFile(file);
    res.status(201).json({ data: result });
  },

  async addPlantImage(req: Request, res: Response) {
    const plantId = Number(req.params.plantId);
    const image = await uploadsService.addPlantImage(plantId, req.body);
    res.status(201).json({ data: image });
  },

  async removePlantImage(req: Request, res: Response) {
    const result = await uploadsService.removePlantImage(Number(req.params.imageId));
    res.json({ data: result });
  },
};
