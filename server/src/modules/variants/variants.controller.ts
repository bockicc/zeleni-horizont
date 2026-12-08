import type { Request, Response } from 'express';
import { variantsService } from './variants.service.js';

export const variantsController = {
  async listByPlant(req: Request, res: Response) {
    res.json({ data: await variantsService.listByPlant(Number(req.params.plantId)) });
  },
  async create(req: Request, res: Response) {
    const plantId = Number(req.params.plantId ?? req.body.plantId);
    const variant = await variantsService.create(plantId, req.body);
    res.status(201).json({ data: variant });
  },
  async update(req: Request, res: Response) {
    const variant = await variantsService.update(Number(req.params.id), req.body);
    res.json({ data: variant });
  },
  async remove(req: Request, res: Response) {
    res.json({ data: await variantsService.remove(Number(req.params.id)) });
  },
};
