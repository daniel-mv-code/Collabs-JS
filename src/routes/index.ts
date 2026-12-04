import { Router } from 'express';
import healthRoutes from './health.routes';
import loanRoutes from './loan.routes';

const router = Router();

router.use('/health', healthRoutes);
router.use('/loans', loanRoutes);

export default router;