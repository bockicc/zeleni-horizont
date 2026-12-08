import type { Request, Response } from 'express';
import { dashboardService } from './dashboard.service.js';

export const dashboardController = {
  async summary(_req: Request, res: Response) {
    res.json({ data: await dashboardService.getSummary() });
  },
};
