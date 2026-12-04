import { Router } from 'express';
import { LoanController } from '../controllers/loan.controller';
import { validateLoanPayload } from '../middlewares/validateLoan.middleware';

const router = Router();

router.post(
    '/',
    validateLoanPayload,
    LoanController.createLoan
);

export default router;