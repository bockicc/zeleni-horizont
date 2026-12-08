import type { Request, Response } from 'express';
import { plantsService } from './plants.service.js';

export const plantsController = {
  async list(req: Request, res: Response) {
    res.json(await plantsService.list(req.query as Record<string, unknown>, false));
  },
  async listAdmin(req: Request, res: Response) {
    res.json(await plantsService.list(req.query as Record<string, unknown>, true));
  },
  async getBySlug(req: Request, res: Response) {
    res.json({ data: await plantsService.getBySlug(String(req.params.slug), false) });
  },
  async getBySlugAdmin(req: Request, res: Response) {
    res.json({ data: await plantsService.getBySlug(String(req.params.slug), true) });
  },
  async create(req: Request, res: Response) {
    const plant = await plantsService.create(req.body);
    res.status(201).json({ data: plant });
  },
  async update(req: Request, res: Response) {
    const plant = await plantsService.update(Number(req.params.id), req.body);
    res.json({ data: plant });
  },
  async remove(req: Request, res: Response) {
    const result = await plantsService.remove(Number(req.params.id));
    res.json({ data: result });
  },
};
