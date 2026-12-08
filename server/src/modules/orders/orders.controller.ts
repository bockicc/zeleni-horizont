import type { Request, Response } from 'express';
import { ordersService } from './orders.service.js';
import type { OrderStatus } from '@zeleni-horizont/shared';

export const ordersController = {
  async create(req: Request, res: Response) {
    const order = await ordersService.createCheckout(req.body);
    res.status(201).json({ data: order });
  },
  async list(_req: Request, res: Response) {
    res.json({ data: await ordersService.list() });
  },
  async getById(req: Request, res: Response) {
    res.json({ data: await ordersService.getById(Number(req.params.id)) });
  },
  async getByOrderNumber(req: Request, res: Response) {
    res.json({ data: await ordersService.getByOrderNumber(String(req.params.orderNumber)) });
  },
  async updateStatus(req: Request, res: Response) {
    const status = req.body?.status as OrderStatus;
    res.json({ data: await ordersService.updateStatus(Number(req.params.id), status) });
  },
};
