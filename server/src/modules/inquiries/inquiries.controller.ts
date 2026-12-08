import type { Request, Response } from 'express';
import { inquiriesService } from './inquiries.service.js';

export const inquiriesController = {
  async submit(req: Request, res: Response) {
    const result = await inquiriesService.submit(req.body);
    res.status(201).json({ data: result });
  },
  async list(_req: Request, res: Response) {
    res.json({ data: await inquiriesService.list() });
  },
  async getById(req: Request, res: Response) {
    res.json({ data: await inquiriesService.getById(Number(req.params.id)) });
  },
  async update(req: Request, res: Response) {
    res.json({ data: await inquiriesService.update(Number(req.params.id), req.body) });
  },
};
