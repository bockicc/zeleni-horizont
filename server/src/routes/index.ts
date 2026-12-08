import { Router } from 'express';
import { healthRouter } from './health.js';
import { authRouter } from '../modules/auth/auth.routes.js';
import { categoriesRouter } from '../modules/categories/categories.routes.js';
import { plantsRouter } from '../modules/plants/plants.routes.js';
import { variantsRouter } from '../modules/variants/variants.routes.js';
import { uploadsRouter } from '../modules/uploads/uploads.routes.js';
import { ordersRouter } from '../modules/orders/orders.routes.js';
import { inquiriesRouter } from '../modules/inquiries/inquiries.routes.js';
import { dashboardRouter } from '../modules/dashboard/dashboard.routes.js';

export const apiRouter = Router();

apiRouter.use('/health', healthRouter);
apiRouter.use('/auth', authRouter);
apiRouter.use('/categories', categoriesRouter);
apiRouter.use('/plants', plantsRouter);
apiRouter.use('/variants', variantsRouter);
apiRouter.use('/uploads', uploadsRouter);
apiRouter.use('/orders', ordersRouter);
apiRouter.use('/inquiries', inquiriesRouter);
apiRouter.use('/dashboard', dashboardRouter);
