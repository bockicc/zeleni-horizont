import type { Request, Response } from 'express';
import { categoriesService } from './categories.service.js';

export const categoriesController = {
  async listPublic(_req: Request, res: Response) {
    res.json({ data: await categoriesService.listPublic() });
  },
  async listAll(_req: Request, res: Response) {
    res.json({ data: await categoriesService.listAll() });
  },
  async getBySlug(req: Request, res: Response) {
    res.json({ data: await categoriesService.getBySlug(String(req.params.slug)) });
  },
  async create(req: Request, res: Response) {
    const category = await categoriesService.create(req.body);
    res.status(201).json({ data: category });
  },
  async update(req: Request, res: Response) {
    const id = Number(req.params.id);
    const category = await categoriesService.update(id, req.body);
    res.json({ data: category });
  },
  async remove(req: Request, res: Response) {
    const id = Number(req.params.id);
    const result = await categoriesService.remove(id);
    res.json({ data: result });
  },
};
